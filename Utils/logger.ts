import {createLogger, format, transports} from 'winston';
import fs from 'fs';
import path from 'path';
const logDir = path.join(__dirname,'../../logs');
if (!fs.existsSync(logDir)){
    fs.mkdirSync(logDir);
}
const logFile = path.join(logDir, 'test-run-${new Date().toISOString().replace(/:/g,"_")}.log');

const logger = createLogger({
    level: 'info',
    format: format.combine(
        format.timestamp({format: 'YYYY-MM-DD HH:mm:ss'}),  
        format.printf(info => `${info.timestamp} [${info.level.toUpperCase()}]: ${info.message}`)
    ),
    transports: [
        new transports.File({ filename: logFile }),
        new transports.Console()
    ]
});
