// String utilities
function capitalize(str) {
  if (typeof str !== 'string') return '';
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

function trim(str) {
  if (typeof str !== 'string') return '';
  return str.trim();
}

function camelCase(str) {
  if (typeof str !== 'string') return '';
  return str
    .toLowerCase()
    .replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
}

// Array utilities
function chunk(array, size) {
  if (!Array.isArray(array) || size <= 0) return [];
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

function flatten(array) {
  if (!Array.isArray(array)) return [];
  return array.reduce((flat, toFlatten) => {
    return flat.concat(Array.isArray(toFlatten) ? flatten(toFlatten) : toFlatten);
  }, []);
}

function unique(array) {
  if (!Array.isArray(array)) return [];
  return [...new Set(array)];
}

// Object utilities
function pick(obj, keys) {
  if (typeof obj !== 'object' || obj === null || !Array.isArray(keys)) return {};
  const result = {};
  for (const key of keys) {
    if (key in obj) {
      result[key] = obj[key];
    }
  }
  return result;
}

function omit(obj, keys) {
  if (typeof obj !== 'object' || obj === null || !Array.isArray(keys)) return {};
  const result = { ...obj };
  for (const key of keys) {
    delete result[key];
  }
  return result;
}

function merge(...objects) {
  return Object.assign({}, ...objects);
}

// Date utilities
function formatDate(date, format) {
  if (!(date instanceof Date) || isNaN(date)) return '';
  const map = {
    YYYY: date.getFullYear(),
    MM: String(date.getMonth() + 1).padStart(2, '0'),
    DD: String(date.getDate()).padStart(2, '0'),
    hh: String(date.getHours()).padStart(2, '0'),
    mm: String(date.getMinutes()).padStart(2, '0'),
    ss: String(date.getSeconds()).padStart(2, '0'),
  };
  return format.replace(/YYYY|MM|DD|hh|mm|ss/g, matched => map[matched]);
}

function parseDate(dateString) {
  const date = new Date(dateString);
  return isNaN(date) ? null : date;
}

function isWeekend(date) {
  if (!(date instanceof Date) || isNaN(date)) return false;
  const day = date.getDay();
  return day === 0 || day === 6;
}

// Validation utilities
function isEmail(str) {
  if (typeof str !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(str);
}

function isURL(str) {
  if (typeof str !== 'string') return false;
  try {
    new URL(str);
    return true;
  } catch (_) {
    return false;
  }
}

function isStrongPassword(str) {
  if (typeof str !== 'string') return false;
  // At least 8 chars, one uppercase, one lowercase, one number, one special char
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(str);
}

// File system utilities (Node.js)
function readFile(path) {
  const fs = require('fs');
  const util = require('util');
  const readFileUtil = util.promisify(fs.readFile);
  return readFileUtil(path, 'utf8');
}

function writeFile(path, data) {
  const fs = require('fs');
  const util = require('util');
  const writeFileUtil = util.promisify(fs.writeFile);
  return writeFileUtil(path, data, 'utf8');
}

function exists(path) {
  const fs = require('fs');
  const util = require('util');
  const statUtil = util.promisify(fs.stat);
  return statUtil(path)
    .then(() => true)
    .catch(() => false);
}

// HTTP utilities (using node-fetch or similar, but we'll use a placeholder for now)
// In a real scenario, you would use a library like axios or node-fetch.
// For the sake of this example, we'll use a simple wrapper around the built-in http/https modules.
// However, note that the built-in modules are callback-based and not as straightforward.
// We'll use a simplified version that assumes a global fetch is available (like in modern environments) or we'll use a placeholder.

// Since we are in a Node.js environment and we don't want to add external dependencies in the utils themselves,
// we'll leave the HTTP utilities as stubs that throw an error, indicating that the user must provide an implementation.
// Alternatively, we can use the built-in http and https modules, but that is more complex.
// For the purpose of this task, we'll implement a simple version using the 'https' module for GET and POST.

function _makeHttpRequest(options, data = null) {
  const https = require('https');
  const http = require('http');
  const { URL } = require('url');

  const url = new URL(options.url);
  const isHttps = url.protocol === 'https:';
  const client = isHttps ? https : http;

  const requestOptions = {
    hostname: url.hostname,
    port: url.port || (isHttps ? 443 : 80),
    path: url.pathname + url.search,
    method: options.method || 'GET',
    headers: options.headers || {},
  };

  if (data) {
    if (typeof data === 'string') {
      requestOptions.headers['Content-Length'] = Buffer.byteLength(data);
    } else if (typeof data === 'object') {
      const jsonData = JSON.stringify(data);
      requestOptions.headers['Content-Type'] = 'application/json';
      requestOptions.headers['Content-Length'] = Buffer.byteLength(jsonData);
      data = jsonData;
    }
  }

  return new Promise((resolve, reject) => {
    const req = client.request(requestOptions, (res) => {
      let chunks = [];
      res.on('data', (chunk) => {
        chunks.push(chunk);
      });
      res.on('end', () => {
        const body = Buffer.concat(chunks);
        try {
          const json = JSON.parse(body);
          resolve(json);
        } catch (e) {
          resolve(body.toString());
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    if (data) {
      req.write(data);
    }

    req.end();
  });
}

function get(url, options = {}) {
  return _makeHttpRequest({ url, method: 'GET', ...options });
}

function post(url, data, options = {}) {
  return _makeHttpRequest({ url, method: 'POST', ...options }, data);
}

function put(url, data, options = {}) {
  return _makeHttpRequest({ url, method: 'PUT', ...options }, data);
}

// Debounce utility (function utility)
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func.apply(this, args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle utility (function utility)
function throttle(func, limit) {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Export all utilities
module.exports = {
  // String
  capitalize,
  trim,
  camelCase,
  // Array
  chunk,
  flatten,
  unique,
  // Object
  pick,
  omit,
  merge,
  // Date
  formatDate,
  parseDate,
  isWeekend,
  // Validation
  isEmail,
  isURL,
  isStrongPassword,
  // File System
  readFile,
  writeFile,
  exists,
  // HTTP
  get,
  post,
  put,
  // Function
  debounce,
  throttle,
};