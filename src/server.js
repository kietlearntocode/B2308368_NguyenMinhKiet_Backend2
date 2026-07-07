const app = require('./app');
const config = require('./app/config');
const MongoDB = require('./app/utils/mongodb.util');

//start server
const PORT = config.app.port;

async function startServer() {
    try {
        await MongoDB.connect(config.db.uri);
        console.log('Connected to database');
    } catch (error) {
        console.log('Failed to connect to database', error);
        process.exit(1);
    }
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

startServer();