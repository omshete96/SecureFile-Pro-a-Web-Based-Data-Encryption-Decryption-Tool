"use client"
import { useState, useEffect } from 'react';

// Simple SVG Icons
const LockClosedIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const LockOpenIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
  </svg>
);

const ShieldCheckIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const DocumentIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const ArrowUpTrayIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
  </svg>
);

const ArrowDownTrayIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 11l3 3m0 0l3-3m-3 3V8" />
  </svg>
);

const EyeIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const EyeSlashIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
  </svg>
);

const ArrowLeftIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

const CheckCircleIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const XCircleIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const RefreshIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
);

const KeyIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
  </svg>
);

const DownloadIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

const CopyIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

export default function FileProcessor() {
  const [currentStep, setCurrentStep] = useState('choice');
  const [selectedFile, setSelectedFile] = useState(null);
  const [encryptionMethod, setEncryptionMethod] = useState('hybrid'); // 'password', 'hybrid'
  const [key, setKey] = useState(''); // For password
  const [publicKey, setPublicKey] = useState('');
  const [privateKey, setPrivateKey] = useState('');
  const [sameKeyMode, setSameKeyMode] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [loading, setLoading] = useState(false);
  const [keyGenLoading, setKeyGenLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [operationStatus, setOperationStatus] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [theme, setTheme] = useState('light');

  // Browser history management
  useEffect(() => {
    const currentState = { step: currentStep };
    window.history.replaceState(currentState, '', window.location.href);

    const handlePopState = (event) => {
      if (event.state && event.state.step) {
        setCurrentStep(event.state.step);
        if (event.state.step === 'choice') {
          resetForm();
        }
      } else {
        setCurrentStep('choice');
        resetForm();
      }
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Sync theme state with document on mount
  useEffect(() => {
    try {
      const isDark = document.documentElement.classList.contains('dark');
      setTheme(isDark ? 'dark' : 'light');
    } catch (e) { }
  }, []);

  useEffect(() => {
    const currentState = { step: currentStep };
    const url = window.location.href;

    if (currentStep !== 'choice' || window.history.state?.step) {
      window.history.pushState(currentState, '', url);
    }
  }, [currentStep]);

  // Handle same key mode
  useEffect(() => {
    if (sameKeyMode && publicKey) {
      setPrivateKey(publicKey);
    }
  }, [sameKeyMode, publicKey]);

  const resetForm = () => {
    setSelectedFile(null);
    setKey('');
    setPublicKey('');
    setPrivateKey('');
    setSameKeyMode(false);
    setShowKey(false);
    setMessage('');
    setOperationStatus(null);
    setEncryptionMethod('hybrid');
  };

  const handleBack = () => {
    window.history.back();
  };

  const navigateToStep = (step) => {
    setCurrentStep(step);
    resetForm();
  };

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
    setMessage('');
    setOperationStatus(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      setSelectedFile(file);
      setMessage('');
      setOperationStatus(null);
    }
  };

  // Generate RSA key pair
  const handleGenerateKeys = async () => {
    setKeyGenLoading(true);
    setMessage('');
    try {
      const response = await fetch('http://localhost:3001/api/keygen', {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error('Key generation failed');
      }

      const data = await response.json();
      setPublicKey(data.publicKey);
      setPrivateKey(data.privateKey);
      setMessage('RSA key pair generated successfully!');
      setOperationStatus('success');
    } catch (error) {
      console.error('Key generation error:', error);
      setMessage('Failed to generate keys. Make sure the backend is running.');
      setOperationStatus('error');
    } finally {
      setKeyGenLoading(false);
    }
  };

  // Download key as file
  const downloadKey = (keyContent, filename) => {
    const blob = new Blob([keyContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Copy key to clipboard
  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage('Copied to clipboard!');
      setTimeout(() => setMessage(''), 2000);
    } catch (error) {
      console.error('Copy failed:', error);
    }
  };

  // Enhanced file download function
  const downloadFile = (data, filename, isDecrypted = false) => {
    let mimeType = 'application/octet-stream';

    if (isDecrypted) {
      const extension = filename.split('.').pop()?.toLowerCase();
      const mimeTypes = {
        'txt': 'text/plain',
        'pdf': 'application/pdf',
        'doc': 'application/msword',
        'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'jpg': 'image/jpeg',
        'jpeg': 'image/jpeg',
        'png': 'image/png',
        'gif': 'image/gif',
        'mp3': 'audio/mpeg',
        'mp4': 'video/mp4',
        'zip': 'application/zip',
        'json': 'application/json',
        'csv': 'text/csv',
        'html': 'text/html',
        'css': 'text/css',
        'js': 'text/javascript'
      };
      mimeType = mimeTypes[extension] || 'application/octet-stream';
    }

    const blob = new Blob([data], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();

    setTimeout(() => {
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    }, 100);
  };

  const getProcessedFilename = (originalName, isEncryption) => {
    if (isEncryption) {
      return `${originalName}.enc`;
    } else {
      if (originalName.endsWith('.enc')) {
        return originalName.slice(0, -4);
      } else {
        const lastDotIndex = originalName.lastIndexOf('.');
        if (lastDotIndex > 0) {
          const name = originalName.substring(0, lastDotIndex);
          const ext = originalName.substring(lastDotIndex);
          return `${name}_decrypted${ext}`;
        } else {
          return `${originalName}_decrypted`;
        }
      }
    }
  };

  const handleProcess = async () => {
    // Validate inputs based on method
    if (!selectedFile) {
      setMessage('Please select a file');
      setOperationStatus('error');
      return;
    }

    const isEncrypt = currentStep === 'encrypt';

    if (encryptionMethod === 'password') {
      if (!key.trim()) {
        setMessage('Please enter a password');
        setOperationStatus('error');
        return;
      }
    } else if (encryptionMethod === 'hybrid') {
      if (isEncrypt) {
        if (!publicKey.trim()) {
          setMessage('Please provide a public key or generate one');
          setOperationStatus('error');
          return;
        }
        // Validate it's actually a public key
        if (publicKey.includes('PRIVATE KEY')) {
          setMessage('Error: You provided a PRIVATE key. For encryption, please use a PUBLIC key.');
          setOperationStatus('error');
          return;
        }
      } else {
        if (!privateKey.trim()) {
          setMessage('Please provide a private key');
          setOperationStatus('error');
          return;
        }
        // Validate it's actually a private key
        if (privateKey.includes('PUBLIC KEY') && !privateKey.includes('PRIVATE KEY')) {
          setMessage('Error: You provided a PUBLIC key. For decryption, you need the PRIVATE key.');
          setOperationStatus('error');
          return;
        }
      }
    }

    setLoading(true);
    setMessage('');
    setOperationStatus(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('method', encryptionMethod);

      if (encryptionMethod === 'password') {
        formData.append('key', key.trim());
      } else if (encryptionMethod === 'hybrid') {
        if (isEncrypt) {
          formData.append('publicKey', publicKey);
        } else {
          formData.append('privateKey', privateKey);
        }
      }

      const endpoint = isEncrypt ? 'http://localhost:3001/api/encrypt' : 'http://localhost:3001/api/decrypt';
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Processing failed');
      }

      const arrayBuffer = await response.arrayBuffer();
      const data = new Uint8Array(arrayBuffer);

      const filename = getProcessedFilename(selectedFile.name, isEncrypt);

      downloadFile(data, filename, !isEncrypt);

      setMessage(`${isEncrypt ? 'Encryption' : 'Decryption'} completed successfully! File "${filename}" has been downloaded.`);
      setOperationStatus('success');

      setSelectedFile(null);

      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput) {
        fileInput.value = '';
      }

    } catch (error) {
      console.error('Processing error:', error);
      setMessage(`Error: ${error.message}`);
      setOperationStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const handleNewOperation = () => {
    setSelectedFile(null);
    setMessage('');
    setOperationStatus(null);
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const validateEncryptedFile = (file) => {
    if (currentStep === 'decrypt' && !file.name.includes('.enc')) {
      setMessage('Warning: This file doesn\'t appear to be encrypted (missing .enc extension). Proceed with caution.');
      setOperationStatus('error');
      return false;
    }
    return true;
  };

  const handleFileSelectWithValidation = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setMessage('');
      setOperationStatus(null);

      if (currentStep === 'decrypt') {
        validateEncryptedFile(file);
      }
    }
  };

  const handleDropWithValidation = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      setSelectedFile(file);
      setMessage('');
      setOperationStatus(null);

      if (currentStep === 'decrypt') {
        validateEncryptedFile(file);
      }
    }
  };

  // Method info based on selection
  const getMethodInfo = () => {
    switch (encryptionMethod) {
      case 'password':
        return {
          name: 'Password (AES-256)',
          description: 'Symmetric encryption using AES-256. Uses a password to derive the encryption key.',
          color: 'blue'
        };
      case 'hybrid':
        return {
          name: 'RSA + AES Hybrid',
          description: 'Asymmetric encryption combining RSA-2048 for key encryption and AES-256 for data encryption. Most secure option.',
          color: 'green'
        };
      default:
        return { name: '', description: '', color: 'gray' };
    }
  };

  // Landing Page - Choice Selection
  if (currentStep === 'choice') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-full shadow-lg">
                <ShieldCheckIcon className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              SecureFile Pro
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Advanced file Encryption and Decryption with RSA + AES Hybrid security.
              Protect your sensitive files with military-grade asymmetric cryptography.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Encryption Card */}
            <div
              onClick={() => navigateToStep('encrypt')}
              className="group relative overflow-hidden bg-white dark:bg-gray-800 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-blue-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative p-8">
                <div className="flex justify-center mb-6">
                  <div className="bg-gradient-to-r from-green-500 to-blue-500 p-4 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <LockClosedIcon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4 text-center">Encrypt Files</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center mb-6 leading-relaxed">
                  Secure your sensitive files with RSA + AES hybrid encryption. Generate or provide your own key pairs.
                </p>
                <div className="flex items-center justify-center text-sm text-gray-500">
                  <ArrowUpTrayIcon className="h-4 w-4 mr-2" />
                  Upload & Protect
                </div>
              </div>
            </div>

            {/* Decryption Card */}
            <div
              onClick={() => navigateToStep('decrypt')}
              className="group relative overflow-hidden bg-white dark:bg-gray-800 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative p-8">
                <div className="flex justify-center mb-6">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <LockOpenIcon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4 text-center">Decrypt Files</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center mb-6 leading-relaxed">
                  Restore your encrypted files using your private key or password.
                </p>
                <div className="flex items-center justify-center text-sm text-gray-500">
                  <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
                  Unlock & Restore
                </div>
              </div>
            </div>
          </div>

          {/* Feature highlights */}
          <div className="max-w-6xl mx-auto mt-20 grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <ShieldCheckIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">RSA + AES Hybrid</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">RSA-2048 for key encryption, AES-256 for data. Military-grade security.</p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <KeyIcon className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">Flexible Key Management</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">Auto-generate keys or provide your own OpenSSL PEM keys.</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <DocumentIcon className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">Large File Support</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">Streaming encryption handles files of any size, even 10GB+.</p>
            </div>
          </div>

          {/* Developer Credit */}
          <div className="text-center mt-16 pb-8">
            <p className="text-sm text-gray-400 dark:text-gray-500">
              Developed by <span className="font-medium text-gray-600 dark:text-gray-300">Om Shete</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Processing Page (Encrypt/Decrypt)
  const isEncrypt = currentStep === 'encrypt';
  const title = isEncrypt ? 'Encrypt File' : 'Decrypt File';
  const subtitle = isEncrypt
    ? 'Secure your file with RSA + AES hybrid encryption'
    : 'Restore your encrypted file using your private key';
  const gradientFrom = isEncrypt ? 'from-green-500' : 'from-purple-500';
  const gradientTo = isEncrypt ? 'to-blue-500' : 'to-pink-500';
  const IconComponent = isEncrypt ? LockClosedIcon : LockOpenIcon;
  const methodInfo = getMethodInfo();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={handleBack}
            className="flex items-center px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 transition-colors duration-200 rounded-lg hover:bg-white/50 dark:hover:bg-gray-800/50"
          >
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Back to Home
          </button>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">SecureFile Pro</h1>
          </div>
          <div className="w-24"></div>
        </div>

        {/* Main Content */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-gray-700">
            {/* Title Section */}
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className={`bg-gradient-to-r ${gradientFrom} ${gradientTo} p-3 rounded-full shadow-lg`}>
                  <IconComponent className="h-8 w-8 text-white" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">{title}</h2>
              <p className="text-gray-600 dark:text-gray-300">{subtitle}</p>
            </div>

            {/* Encryption Method Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-3">
                Encryption Method
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setEncryptionMethod('hybrid')}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 ${encryptionMethod === 'hybrid'
                    ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                    : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                    }`}
                >
                  <KeyIcon className={`h-6 w-6 mx-auto mb-2 ${encryptionMethod === 'hybrid' ? 'text-green-600' : 'text-gray-500'}`} />
                  <p className={`text-sm font-medium ${encryptionMethod === 'hybrid' ? 'text-green-700 dark:text-green-400' : 'text-gray-600 dark:text-gray-400'}`}>
                    RSA + AES
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Recommended</p>
                </button>

                <button
                  onClick={() => setEncryptionMethod('password')}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 ${encryptionMethod === 'password'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                    }`}
                >
                  <LockClosedIcon className={`h-6 w-6 mx-auto mb-2 ${encryptionMethod === 'password' ? 'text-blue-600' : 'text-gray-500'}`} />
                  <p className={`text-sm font-medium ${encryptionMethod === 'password' ? 'text-blue-700 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'}`}>
                    Password
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">AES-256</p>
                </button>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{methodInfo.description}</p>
            </div>

            {/* File Upload Section */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                Select File {currentStep === 'decrypt' ? '(.enc files)' : ''}
              </label>
              <div
                className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${isDragging
                  ? 'border-blue-400 bg-blue-50 dark:bg-blue-950/30'
                  : selectedFile
                    ? 'border-green-400 bg-green-50 dark:bg-green-950/30'
                    : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                  }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDropWithValidation}
              >
                <input
                  type="file"
                  onChange={handleFileSelectWithValidation}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  accept={currentStep === 'decrypt' ? '.enc' : undefined}
                />
                <div className="space-y-2">
                  <DocumentIcon className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto" />
                  {selectedFile ? (
                    <>
                      <p className="text-green-600 dark:text-green-400 font-medium">{selectedFile.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-gray-600 dark:text-gray-300">
                        Drop your file here or click to browse
                      </p>
                      <p className="text-sm text-gray-400 dark:text-gray-500">
                        Any file type supported - optimized for large files
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Key Input Section - Different based on method */}
            {encryptionMethod === 'hybrid' ? (
              <div className="mb-6 space-y-4">
                {/* Key Generation Button */}
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                    RSA Key Pair
                  </label>
                  <button
                    onClick={handleGenerateKeys}
                    disabled={keyGenLoading}
                    className="flex items-center px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg hover:from-green-600 hover:to-blue-600 transition-all duration-200 disabled:opacity-50"
                  >
                    {keyGenLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                        Generating...
                      </>
                    ) : (
                      <>
                        <KeyIcon className="h-4 w-4 mr-2" />
                        Auto-Generate Keys
                      </>
                    )}
                  </button>
                </div>

                {/* RSA Key Info Note */}
                <div className="flex items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <ShieldCheckIcon className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2 flex-shrink-0" />
                  <div className="text-sm text-blue-700 dark:text-blue-300">
                    <strong>RSA Key Pair:</strong> Use <span className="font-semibold">Public Key</span> for encryption, <span className="font-semibold">Private Key</span> for decryption. Keep your private key secure!
                  </div>
                </div>

                {/* Public Key */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                      Public Key {isEncrypt ? '(Required for Encryption)' : '(Optional)'}
                    </label>
                    <div className="flex gap-2">
                      {publicKey && (
                        <>
                          <button
                            onClick={() => copyToClipboard(publicKey)}
                            className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                            title="Copy"
                          >
                            <CopyIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => downloadKey(publicKey, 'public_key.pem')}
                            className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                            title="Download"
                          >
                            <DownloadIcon className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  <textarea
                    value={publicKey}
                    onChange={(e) => {
                      setPublicKey(e.target.value);
                      if (sameKeyMode) {
                        setPrivateKey(e.target.value);
                      }
                    }}
                    placeholder="Paste your public key here (PEM format) or click 'Auto-Generate Keys'"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 font-mono text-xs"
                  />
                </div>

                {/* Private Key */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                      Private Key {!isEncrypt ? '(Required for Decryption)' : '(Save this securely!)'}
                    </label>
                    <div className="flex gap-2">
                      {privateKey && (
                        <>
                          <button
                            onClick={() => copyToClipboard(privateKey)}
                            className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                            title="Copy"
                          >
                            <CopyIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => downloadKey(privateKey, 'private_key.pem')}
                            className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                            title="Download"
                          >
                            <DownloadIcon className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  <textarea
                    value={privateKey}
                    onChange={(e) => setPrivateKey(e.target.value)}
                    placeholder="Paste your private key here (PEM format) or use 'Auto-Generate Keys'"
                    rows={4}
                    disabled={sameKeyMode}
                    className={`w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 font-mono text-xs ${sameKeyMode ? 'opacity-50' : ''}`}
                  />
                </div>

                {isEncrypt && privateKey && (
                  <div className="p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl">
                    <div className="flex items-start">
                      <ShieldCheckIcon className="h-5 w-5 text-amber-600 mr-2 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-amber-800 dark:text-amber-300">
                        <p className="font-medium">Important: Save Your Private Key!</p>
                        <p>Download or copy your private key now. You'll need it to decrypt your file later.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Simple Key/Password Input for XOR and Password methods */
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                  {encryptionMethod === 'password' ? 'Password' : 'Encryption Key'}
                </label>
                <div className="relative">
                  <input
                    type={showKey ? 'text' : 'password'}
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    placeholder={encryptionMethod === 'password' ? 'Enter a strong password' : 'Enter your encryption key'}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 pr-12 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-300 hover:text-gray-600 dark:hover:text-gray-100 transition-colors duration-200"
                  >
                    {showKey ? (
                      <EyeSlashIcon className="h-5 w-5" />
                    ) : (
                      <EyeIcon className="h-5 w-5" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {currentStep === 'decrypt'
                    ? `Enter the same ${encryptionMethod === 'password' ? 'password' : 'key'} used for encryption`
                    : `Keep your ${encryptionMethod === 'password' ? 'password' : 'key'} safe - you'll need it to decrypt your files`
                  }
                </p>
              </div>
            )}

            {/* Process Button */}
            <button
              onClick={handleProcess}
              disabled={loading || !selectedFile}
              className={`w-full py-4 px-6 rounded-xl font-medium text-white transition-all duration-200 ${loading || !selectedFile
                ? 'bg-gray-300 cursor-not-allowed'
                : `bg-gradient-to-r ${gradientFrom} ${gradientTo} hover:shadow-lg transform hover:-translate-y-0.5`
                }`}
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                  {isEncrypt ? 'Encrypting...' : 'Decrypting...'}
                </div>
              ) : (
                <>
                  {isEncrypt ? 'Encrypt File' : 'Decrypt File'}
                </>
              )}
            </button>

            {/* Status Message Display */}
            {message && (
              <div className={`mt-6 p-4 rounded-xl border ${operationStatus === 'success'
                ? 'bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800'
                : 'bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800'
                }`}>
                <div className="flex items-center">
                  {operationStatus === 'success' ? (
                    <CheckCircleIcon className="h-5 w-5 mr-2 flex-shrink-0" />
                  ) : (
                    <XCircleIcon className="h-5 w-5 mr-2 flex-shrink-0" />
                  )}
                  <p className="font-medium">{message}</p>
                </div>
              </div>
            )}

            {/* Action Buttons after operation */}
            {operationStatus && (
              <div className="mt-6 flex gap-4">
                <button
                  onClick={handleNewOperation}
                  className="flex-1 flex items-center justify-center px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-100 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
                >
                  <RefreshIcon className="h-5 w-5 mr-2" />
                  {operationStatus === 'success' ? 'Process Another File' : 'Try Again'}
                </button>
                <button
                  onClick={() => navigateToStep('choice')}
                  className="flex-1 px-4 py-3 bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 rounded-xl hover:bg-blue-200 dark:hover:bg-blue-900/40 transition-colors duration-200"
                >
                  Back to Home
                </button>
              </div>
            )}

            {/* Security Notice */}
            <div className="mt-8 p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl">
              <div className="flex items-start">
                <ShieldCheckIcon className="h-5 w-5 text-amber-600 mr-2 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-amber-800 dark:text-amber-300">
                  <p className="font-medium mb-1">Security Notice</p>
                  <p>
                    {encryptionMethod === 'hybrid'
                      ? 'RSA+AES hybrid encryption provides the highest security. Your file is encrypted with a random AES key, which is then encrypted with your RSA public key.'
                      : encryptionMethod === 'password'
                        ? 'AES-256 encryption with password derivation. Use a strong, unique password for best security.'
                        : 'XOR encryption is for legacy compatibility only. Not recommended for sensitive data.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}