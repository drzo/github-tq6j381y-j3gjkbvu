// DOM Elements
const sidebar = document.querySelector('.sidebar');
const sidebarItems = document.querySelectorAll('.sidebar-menu li');
const views = document.querySelectorAll('.view');
const browserWebview = document.getElementById('browser-webview');
const urlInput = document.getElementById('url-input');
const goBtn = document.getElementById('go-btn');
const backBtn = document.getElementById('back-btn');
const forwardBtn = document.getElementById('forward-btn');
const refreshBtn = document.getElementById('refresh-btn');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const chatMessages = document.getElementById('chat-messages');
const themeSelect = document.getElementById('theme-select');
const stayOnTopCheckbox = document.getElementById('stay-on-top');
const defaultUrlInput = document.getElementById('default-url');
const assistantNameInput = document.getElementById('assistant-name');
const saveSettingsBtn = document.getElementById('save-settings');
const resetSettingsBtn = document.getElementById('reset-settings');
const addUrlBtn = document.getElementById('add-url-btn');

// Electron modules
const { ipcRenderer } = require('electron');
const Store = require('electron-store');

// Initialize store
const store = new Store({
  name: 'echonet-config',
  defaults: {
    theme: 'dark',
    stayOnTop: false,
    defaultUrl: 'https://www.google.com/',
    assistantName: 'Echo',
    chatHistory: []
  }
});

// Load settings
function loadSettings() {
  // Set theme
  const theme = store.get('theme');
  document.documentElement.setAttribute('data-theme', theme);
  themeSelect.value = theme;
  
  // Set other settings
  stayOnTopCheckbox.checked = store.get('stayOnTop');
  defaultUrlInput.value = store.get('defaultUrl');
  assistantNameInput.value = store.get('assistantName');
  
  // Load chat history
  const chatHistory = store.get('chatHistory');
  if (chatHistory && chatHistory.length > 0) {
    chatMessages.innerHTML = ''; // Clear default message
    chatHistory.forEach(message => {
      addMessageToChat(message.text, message.type, message.timestamp);
    });
  }
}

// Save settings
function saveSettings() {
  store.set('theme', themeSelect.value);
  store.set('stayOnTop', stayOnTopCheckbox.checked);
  store.set('defaultUrl', defaultUrlInput.value);
  store.set('assistantName', assistantNameInput.value);
  
  // Apply theme
  document.documentElement.setAttribute('data-theme', themeSelect.value);
  
  // Notify main process
  ipcRenderer.send('settings-updated', {
    theme: themeSelect.value,
    stayOnTop: stayOnTopCheckbox.checked
  });
  
  // Show confirmation
  alert('Settings saved successfully!');
}

// Reset settings
function resetSettings() {
  if (confirm('Are you sure you want to reset all settings to default?')) {
    store.clear();
    loadSettings();
    alert('Settings have been reset to default.');
  }
}

// Navigation between views
function switchView(viewName) {
  sidebarItems.forEach(item => {
    item.classList.remove('active');
    if (item.dataset.view === viewName) {
      item.classList.add('active');
    }
  });
  
  views.forEach(view => {
    view.classList.remove('active');
    if (view.classList.contains(`${viewName}-view`)) {
      view.classList.add('active');
    }
  });
}

// Browser navigation
function navigateTo(url) {
  // Add http:// if not present
  if (!/^https?:\/\//i.test(url)) {
    url = 'http://' + url;
  }
  
  browserWebview.src = url;
  urlInput.value = url;
}

// Add message to chat
function addMessageToChat(text, type, timestamp) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  contentDiv.textContent = text;
  
  const timeDiv = document.createElement('div');
  timeDiv.className = 'message-time';
  
  // Format timestamp
  const messageTime = timestamp ? new Date(timestamp) : new Date();
  timeDiv.textContent = messageTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  messageDiv.appendChild(contentDiv);
  messageDiv.appendChild(timeDiv);
  chatMessages.appendChild(messageDiv);
  
  // Scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;
  
  // Save to history if not a system message
  if (type !== 'system') {
    const chatHistory = store.get('chatHistory') || [];
    chatHistory.push({
      text,
      type,
      timestamp: messageTime.toISOString()
    });
    
    // Limit history to last 100 messages
    if (chatHistory.length > 100) {
      chatHistory.shift();
    }
    
    store.set('chatHistory', chatHistory);
  }
}

// Send message to Echo
function sendMessage() {
  const message = chatInput.value.trim();
  if (!message) return;
  
  // Add user message to chat
  addMessageToChat(message, 'user');
  
  // Clear input
  chatInput.value = '';
  
  // Send to main process
  ipcRenderer.send('echo-message', message);
}

// Add URL dialog
function showAddUrlDialog() {
  const url = prompt('Enter URL to add:');
  if (url) {
    // In a real app, this would add to the sidebar
    alert(`URL "${url}" would be added to the sidebar.`);
  }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', loadSettings);

// Sidebar navigation
sidebarItems.forEach(item => {
  item.addEventListener('click', () => {
    switchView(item.dataset.view);
  });
});

// Browser controls
goBtn.addEventListener('click', () => {
  navigateTo(urlInput.value);
});

urlInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    navigateTo(urlInput.value);
  }
});

backBtn.addEventListener('click', () => {
  if (browserWebview.canGoBack()) {
    browserWebview.goBack();
  }
});

forwardBtn.addEventListener('click', () => {
  if (browserWebview.canGoForward()) {
    browserWebview.goForward();
  }
});

refreshBtn.addEventListener('click', () => {
  browserWebview.reload();
});

// Update URL when webview navigates
browserWebview.addEventListener('did-navigate', (e) => {
  urlInput.value = e.url;
});

// Chat controls
sendBtn.addEventListener('click', sendMessage);

chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// Settings controls
saveSettingsBtn.addEventListener('click', saveSettings);
resetSettingsBtn.addEventListener('click', resetSettings);

// Add URL button
addUrlBtn.addEventListener('click', showAddUrlDialog);

// IPC events
ipcRenderer.on('theme-changed', (event, theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  themeSelect.value = theme;
});

ipcRenderer.on('echo-response', (event, response) => {
  const assistantName = store.get('assistantName');
  addMessageToChat(`${assistantName}: ${response.text.replace('Echo: ', '')}`, 'echo', response.timestamp);
});

// Initialize browser with default URL
browserWebview.src = store.get('defaultUrl');
urlInput.value = store.get('defaultUrl');