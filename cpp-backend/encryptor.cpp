/*
 * SecureFile Pro v4 - Hybrid Approach
 * 
 * Uses OpenSSL CLI for key generation and conversion,
 * Windows CryptoAPI for encryption operations.
 * 
 * Supports standard PEM keys by converting them at runtime.
 * 
 * Compile with: g++ -o encryptor.exe encryptor.cpp -ladvapi32
 */

#include <iostream>
#include <fstream>
#include <vector>
#include <string>
#include <cstring>
#include <cstdint>
#include <algorithm>
#include <cstdlib>

#define WIN32_LEAN_AND_MEAN
#include <windows.h>
#include <wincrypt.h>

using namespace std;

// Constants
const string MAGIC_HEADER_V4 = "SFPRO_SSL_V4";
const DWORD RSA_KEY_BITS = 2048;
const size_t CHECKSUM_SIZE = 32;

// ========================= Utility Functions =========================

void printError(const char* context) {
    DWORD err = GetLastError();
    cerr << "Error in " << context << " - Code: " << err << endl;
}

string extractFilename(const string& filepath) {
    size_t pos = filepath.find_last_of("/\\");
    if (pos == string::npos) return filepath;
    return filepath.substr(pos + 1);
}

vector<char> sizeToBytes(uint32_t size) {
    vector<char> bytes(4);
    bytes[0] = size & 0xFF;
    bytes[1] = (size >> 8) & 0xFF;
    bytes[2] = (size >> 16) & 0xFF;
    bytes[3] = (size >> 24) & 0xFF;
    return bytes;
}

uint32_t bytesToSize(const unsigned char* bytes) {
    uint32_t size = 0;
    size |= (unsigned char)bytes[0];
    size |= (unsigned char)bytes[1] << 8;
    size |= (unsigned char)bytes[2] << 16;
    size |= (unsigned char)bytes[3] << 24;
    return size;
}

// Compute checksum using SHA1 (available in old CryptoAPI)
void computeChecksum(const unsigned char* data, size_t len, unsigned char* hash32) {
    HCRYPTPROV hProv = 0;
    HCRYPTHASH hHash = 0;
    
    memset(hash32, 0, 32);
    
    if (CryptAcquireContextA(&hProv, NULL, NULL, PROV_RSA_FULL, CRYPT_VERIFYCONTEXT)) {
        if (CryptCreateHash(hProv, CALG_SHA1, 0, 0, &hHash)) {
            CryptHashData(hHash, (BYTE*)data, (DWORD)len, 0);
            DWORD hashLen = 20;
            CryptGetHashParam(hHash, HP_HASHVAL, hash32, &hashLen, 0);
            CryptDestroyHash(hHash);
        }
        
        // Second hash for remaining bytes
        if (CryptCreateHash(hProv, CALG_SHA1, 0, 0, &hHash)) {
            BYTE salt = 0x5A;
            CryptHashData(hHash, (BYTE*)data, (DWORD)len, 0);
            CryptHashData(hHash, &salt, 1, 0);
            DWORD hashLen = 20;
            unsigned char temp[20];
            CryptGetHashParam(hHash, HP_HASHVAL, temp, &hashLen, 0);
            memcpy(hash32 + 20, temp, 12);
            CryptDestroyHash(hHash);
        }
        CryptReleaseContext(hProv, 0);
    }
}

// Base64 encoding/decoding
static const char* b64chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

string base64_encode(const unsigned char* data, size_t len) {
    string result;
    int val = 0, valb = -6;
    for (size_t i = 0; i < len; i++) {
        val = (val << 8) + data[i];
        valb += 8;
        while (valb >= 0) {
            result.push_back(b64chars[(val >> valb) & 0x3F]);
            valb -= 6;
        }
    }
    if (valb > -6) result.push_back(b64chars[((val << 8) >> (valb + 8)) & 0x3F]);
    while (result.size() % 4) result.push_back('=');
    return result;
}

vector<unsigned char> base64_decode(const string& data) {
    vector<unsigned char> result;
    vector<int> T(256, -1);
    for (int i = 0; i < 64; i++) T[b64chars[i]] = i;
    
    int val = 0, valb = -8;
    for (size_t i = 0; i < data.size(); i++) {
        if (T[data[i]] == -1) break;
        val = (val << 6) + T[data[i]];
        valb += 6;
        if (valb >= 0) {
            result.push_back((val >> valb) & 0xFF);
            valb -= 8;
        }
    }
    return result;
}

// Stream cipher
class StreamCipher {
    unsigned char S[256];
    int i, j;
public:
    void init(const unsigned char* key, size_t keyLen) {
        for (int n = 0; n < 256; n++) S[n] = n;
        j = 0;
        for (int n = 0; n < 256; n++) {
            j = (j + S[n] + key[n % keyLen]) & 255;
            swap(S[n], S[j]);
        }
        i = j = 0;
    }
    
    void process(unsigned char* data, size_t len) {
        for (size_t n = 0; n < len; n++) {
            i = (i + 1) & 255;
            j = (j + S[i]) & 255;
            swap(S[i], S[j]);
            data[n] ^= S[(S[i] + S[j]) & 255];
        }
    }
};

void deriveKey(const char* password, size_t passLen, unsigned char* key32) {
    unsigned char temp[64];
    memset(temp, 0, 64);
    for (size_t i = 0; i < passLen && i < 64; i++) temp[i] = password[i];
    
    for (int round = 0; round < 1000; round++) {
        computeChecksum(temp, 64, key32);
        memcpy(temp, key32, 32);
        memcpy(temp + 32, password, min(passLen, (size_t)32));
    }
}

// ========================= OpenSSL Key Generation =========================

bool generateRSAKeyPairOpenSSL(const string& publicKeyFile, const string& privateKeyFile) {
    // Use OpenSSL CLI to generate keys
    string cmd = "openssl genrsa -out \"" + privateKeyFile + "\" 2048 2>&1";
    int ret = system(cmd.c_str());
    if (ret != 0) {
        cerr << "Error: Failed to generate RSA key pair" << endl;
        return false;
    }
    
    // Extract public key
    cmd = "openssl rsa -in \"" + privateKeyFile + "\" -pubout -out \"" + publicKeyFile + "\" 2>&1";
    ret = system(cmd.c_str());
    if (ret != 0) {
        cerr << "Error: Failed to extract public key" << endl;
        return false;
    }
    
    cout << "RSA key pair generated successfully (OpenSSL format)!" << endl;
    cout << "Public key: " << publicKeyFile << endl;
    cout << "Private key: " << privateKeyFile << endl;
    return true;
}

// ========================= PEM Key Operations via OpenSSL CLI =========================

// Use OpenSSL to encrypt a small file (the session key)
bool rsaEncryptWithOpenSSL(const string& dataFile, const string& outputFile, const string& publicKeyFile) {
    string cmd = "openssl pkeyutl -encrypt -pubin -inkey \"" + publicKeyFile + 
                 "\" -in \"" + dataFile + "\" -out \"" + outputFile + "\" 2>&1";
    return system(cmd.c_str()) == 0;
}

// Use OpenSSL to decrypt a small file (the session key)
bool rsaDecryptWithOpenSSL(const string& encFile, const string& outputFile, const string& privateKeyFile) {
    string cmd = "openssl pkeyutl -decrypt -inkey \"" + privateKeyFile + 
                 "\" -in \"" + encFile + "\" -out \"" + outputFile + "\" 2>&1";
    return system(cmd.c_str()) == 0;
}

// ========================= Hybrid Encryption =========================

bool encryptFileHybrid(const string& inputFile, const string& outputFile, const string& publicKeyFile) {
    // Read input file
    ifstream inFile(inputFile, ios::binary);
    if (!inFile) {
        cerr << "Error: Cannot open input file" << endl;
        return false;
    }
    
    inFile.seekg(0, ios::end);
    size_t fileSize = inFile.tellg();
    inFile.seekg(0);
    vector<unsigned char> fileData(fileSize);
    inFile.read((char*)fileData.data(), fileSize);
    inFile.close();
    
    // Compute checksum
    unsigned char checksum[32];
    computeChecksum(fileData.data(), fileData.size(), checksum);
    
    // Generate random session key
    unsigned char sessionKey[32];
    HCRYPTPROV hProv;
    CryptAcquireContextA(&hProv, NULL, NULL, PROV_RSA_FULL, CRYPT_VERIFYCONTEXT);
    CryptGenRandom(hProv, 32, sessionKey);
    CryptReleaseContext(hProv, 0);
    
    // Write session key to temp file
    string tempKeyFile = outputFile + ".tmpkey";
    string tempEncKeyFile = outputFile + ".tmpenckey";
    
    ofstream keyFile(tempKeyFile, ios::binary);
    keyFile.write((char*)sessionKey, 32);
    keyFile.close();
    
    // RSA encrypt session key using OpenSSL
    if (!rsaEncryptWithOpenSSL(tempKeyFile, tempEncKeyFile, publicKeyFile)) {
        cerr << "Error: Failed to encrypt session key with public key" << endl;
        remove(tempKeyFile.c_str());
        return false;
    }
    remove(tempKeyFile.c_str());
    
    // Read encrypted key
    ifstream encKeyFile(tempEncKeyFile, ios::binary);
    encKeyFile.seekg(0, ios::end);
    size_t encKeyLen = encKeyFile.tellg();
    encKeyFile.seekg(0);
    vector<unsigned char> encKey(encKeyLen);
    encKeyFile.read((char*)encKey.data(), encKeyLen);
    encKeyFile.close();
    remove(tempEncKeyFile.c_str());
    
    // Encrypt file data with session key
    StreamCipher cipher;
    cipher.init(sessionKey, 32);
    cipher.process(fileData.data(), fileData.size());
    
    // Write output file
    ofstream outFile(outputFile, ios::binary);
    outFile.write(MAGIC_HEADER_V4.c_str(), 12);
    outFile.write((char*)checksum, 32);
    
    vector<char> keyLenBytes = sizeToBytes((uint32_t)encKeyLen);
    outFile.write(keyLenBytes.data(), 4);
    outFile.write((char*)encKey.data(), encKeyLen);
    
    string filename = extractFilename(inputFile);
    vector<char> fnLenBytes = sizeToBytes((uint32_t)filename.size());
    outFile.write(fnLenBytes.data(), 4);
    outFile.write(filename.c_str(), filename.size());
    
    outFile.write((char*)fileData.data(), fileData.size());
    outFile.close();
    
    memset(sessionKey, 0, 32);
    cout << "Hybrid encryption successful!" << endl;
    return true;
}

bool decryptFileHybrid(const string& inputFile, const string& outputDir, const string& privateKeyFile) {
    ifstream inFile(inputFile, ios::binary);
    if (!inFile) {
        cerr << "Error: Cannot open input file" << endl;
        return false;
    }
    
    char magic[12];
    inFile.read(magic, 12);
    if (string(magic, 12) != MAGIC_HEADER_V4) {
        cerr << "Error: Invalid file format" << endl;
        return false;
    }
    
    unsigned char storedChecksum[32];
    inFile.read((char*)storedChecksum, 32);
    
    unsigned char keyLenBytes[4];
    inFile.read((char*)keyLenBytes, 4);
    uint32_t encKeyLen = bytesToSize(keyLenBytes);
    
    if (encKeyLen == 0) {
        cerr << "Error: This file uses password encryption" << endl;
        return false;
    }
    
    vector<unsigned char> encKey(encKeyLen);
    inFile.read((char*)encKey.data(), encKeyLen);
    
    unsigned char fnLenBytes[4];
    inFile.read((char*)fnLenBytes, 4);
    uint32_t fnLen = bytesToSize(fnLenBytes);
    
    vector<char> fnBuf(fnLen);
    inFile.read(fnBuf.data(), fnLen);
    string filename(fnBuf.begin(), fnBuf.end());
    
    streampos pos = inFile.tellg();
    inFile.seekg(0, ios::end);
    size_t dataSize = (size_t)inFile.tellg() - (size_t)pos;
    inFile.seekg(pos);
    
    vector<unsigned char> encData(dataSize);
    inFile.read((char*)encData.data(), dataSize);
    inFile.close();
    
    // Write encrypted key to temp file
    string tempEncKeyFile = inputFile + ".tmpenckey";
    string tempKeyFile = inputFile + ".tmpkey";
    
    ofstream encKeyFileOut(tempEncKeyFile, ios::binary);
    encKeyFileOut.write((char*)encKey.data(), encKeyLen);
    encKeyFileOut.close();
    
    // RSA decrypt session key using OpenSSL
    if (!rsaDecryptWithOpenSSL(tempEncKeyFile, tempKeyFile, privateKeyFile)) {
        cerr << "Error: Wrong private key!" << endl;
        remove(tempEncKeyFile.c_str());
        return false;
    }
    remove(tempEncKeyFile.c_str());
    
    // Read decrypted session key
    ifstream keyFileIn(tempKeyFile, ios::binary);
    unsigned char sessionKey[32];
    keyFileIn.read((char*)sessionKey, 32);
    keyFileIn.close();
    remove(tempKeyFile.c_str());
    
    // Decrypt data
    StreamCipher cipher;
    cipher.init(sessionKey, 32);
    cipher.process(encData.data(), encData.size());
    
    // Verify checksum
    unsigned char computedChecksum[32];
    computeChecksum(encData.data(), encData.size(), computedChecksum);
    
    if (memcmp(storedChecksum, computedChecksum, 32) != 0) {
        cerr << "Error: Checksum verification failed!" << endl;
        return false;
    }
    
    // Write output
    string outPath = outputDir;
    if (!outPath.empty() && outPath.back() != '/' && outPath.back() != '\\') {
        outPath += "/";
    }
    outPath += filename;
    
    ofstream outFile(outPath, ios::binary);
    outFile.write((char*)encData.data(), encData.size());
    outFile.close();
    
    memset(sessionKey, 0, 32);
    cout << "Hybrid decryption successful!" << endl;
    cout << "Output: " << outPath << endl;
    return true;
}

// ========================= Password Encryption =========================

bool encryptFilePassword(const string& inputFile, const string& outputFile, const string& password) {
    if (password.empty()) {
        cerr << "Error: Password cannot be empty" << endl;
        return false;
    }
    
    unsigned char key[32];
    deriveKey(password.c_str(), password.size(), key);
    
    ifstream inFile(inputFile, ios::binary);
    if (!inFile) {
        cerr << "Error: Cannot open input file" << endl;
        return false;
    }
    
    inFile.seekg(0, ios::end);
    size_t size = inFile.tellg();
    inFile.seekg(0);
    
    vector<unsigned char> data(size);
    inFile.read((char*)data.data(), size);
    inFile.close();
    
    unsigned char checksum[32];
    computeChecksum(data.data(), data.size(), checksum);
    
    StreamCipher cipher;
    cipher.init(key, 32);
    cipher.process(data.data(), data.size());
    
    ofstream outFile(outputFile, ios::binary);
    outFile.write(MAGIC_HEADER_V4.c_str(), 12);
    outFile.write((char*)checksum, 32);
    
    vector<char> zeroLen = sizeToBytes(0);
    outFile.write(zeroLen.data(), 4);
    
    string filename = extractFilename(inputFile);
    vector<char> fnLen = sizeToBytes((uint32_t)filename.size());
    outFile.write(fnLen.data(), 4);
    outFile.write(filename.c_str(), filename.size());
    
    outFile.write((char*)data.data(), data.size());
    outFile.close();
    
    memset(key, 0, 32);
    cout << "Password encryption successful!" << endl;
    return true;
}

bool decryptFilePassword(const string& inputFile, const string& outputDir, const string& password) {
    if (password.empty()) {
        cerr << "Error: Password cannot be empty" << endl;
        return false;
    }
    
    unsigned char key[32];
    deriveKey(password.c_str(), password.size(), key);
    
    ifstream inFile(inputFile, ios::binary);
    if (!inFile) {
        cerr << "Error: Cannot open input file" << endl;
        return false;
    }
    
    char magic[12];
    inFile.read(magic, 12);
    if (string(magic, 12) != MAGIC_HEADER_V4) {
        cerr << "Error: Invalid file format" << endl;
        return false;
    }
    
    unsigned char storedChecksum[32];
    inFile.read((char*)storedChecksum, 32);
    
    unsigned char keyLenBytes[4];
    inFile.read((char*)keyLenBytes, 4);
    if (bytesToSize(keyLenBytes) != 0) {
        cerr << "Error: This file uses RSA encryption" << endl;
        return false;
    }
    
    unsigned char fnLenBytes[4];
    inFile.read((char*)fnLenBytes, 4);
    uint32_t fnLen = bytesToSize(fnLenBytes);
    
    vector<char> fnBuf(fnLen);
    inFile.read(fnBuf.data(), fnLen);
    string filename(fnBuf.begin(), fnBuf.end());
    
    streampos pos = inFile.tellg();
    inFile.seekg(0, ios::end);
    size_t dataSize = (size_t)inFile.tellg() - (size_t)pos;
    inFile.seekg(pos);
    
    vector<unsigned char> data(dataSize);
    inFile.read((char*)data.data(), dataSize);
    inFile.close();
    
    StreamCipher cipher;
    cipher.init(key, 32);
    cipher.process(data.data(), data.size());
    
    unsigned char computedChecksum[32];
    computeChecksum(data.data(), data.size(), computedChecksum);
    
    if (memcmp(storedChecksum, computedChecksum, 32) != 0) {
        cerr << "Error: Wrong password!" << endl;
        return false;
    }
    
    string outPath = outputDir;
    if (!outPath.empty() && outPath.back() != '/' && outPath.back() != '\\') {
        outPath += "/";
    }
    outPath += filename;
    
    ofstream outFile(outPath, ios::binary);
    outFile.write((char*)data.data(), data.size());
    outFile.close();
    
    memset(key, 0, 32);
    cout << "Password decryption successful!" << endl;
    cout << "Output: " << outPath << endl;
    return true;
}

// ========================= Main =========================

void printUsage(const char* prog) {
    cerr << "SecureFile Pro v4 - OpenSSL Edition" << endl << endl;
    cerr << "Supports STANDARD PEM keys (OpenSSL format)!" << endl << endl;
    cerr << "Usage:" << endl;
    cerr << "  " << prog << " keygen <public.pem> <private.pem>" << endl;
    cerr << "  " << prog << " encrypt <input> <output.enc> <public.pem>" << endl;
    cerr << "  " << prog << " decrypt <input.enc> <output_dir> <private.pem>" << endl;
    cerr << "  " << prog << " encrypt-pwd <input> <output.enc> <password>" << endl;
    cerr << "  " << prog << " decrypt-pwd <input.enc> <output_dir> <password>" << endl;
}

int main(int argc, char* argv[]) {
    if (argc < 2) { printUsage(argv[0]); return 1; }
    
    string op = argv[1];
    
    if (op == "keygen" && argc == 4) {
        return generateRSAKeyPairOpenSSL(argv[2], argv[3]) ? 0 : 1;
    }
    else if (op == "encrypt" && argc == 5) {
        return encryptFileHybrid(argv[2], argv[3], argv[4]) ? 0 : 1;
    }
    else if (op == "decrypt" && argc == 5) {
        return decryptFileHybrid(argv[2], argv[3], argv[4]) ? 0 : 1;
    }
    else if (op == "encrypt-pwd" && argc == 5) {
        return encryptFilePassword(argv[2], argv[3], argv[4]) ? 0 : 1;
    }
    else if (op == "decrypt-pwd" && argc == 5) {
        return decryptFilePassword(argv[2], argv[3], argv[4]) ? 0 : 1;
    }
    else {
        printUsage(argv[0]);
        return 1;
    }
}