const app = require('./api');

// Vercel serverless handler
module.exports = async (req, res) => {
  // Add query string parsing
  const url = require('url');
  const parsedUrl = url.parse(req.url, true);
  req.query = parsedUrl.query;
  
  // Handle the request
  return app(req, res);
};
