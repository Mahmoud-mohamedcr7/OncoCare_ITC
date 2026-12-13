const app = require('../ai-backend/server.js');
module.exports = (req,res) => {
  const route = new URL(req.url,'http://localhost').searchParams.get('route');
  if (route) req.url='/api/'+route;
  return app(req,res);
};
