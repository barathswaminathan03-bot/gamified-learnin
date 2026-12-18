# Setup and deployment

Required: Node 22+, npm, and MongoDB 7+. Create `server/.env` from the example. `JWT_SECRET` must be a unique high-entropy secret; never commit it. Set `CLIENT_ORIGIN` to the deployed client origin and use HTTPS in production so secure cookies are enabled. Deploy the client as static assets and run the server with a managed MongoDB connection and process manager.
