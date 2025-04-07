import winston from "winston";

const truncateLogFormat = winston.format((info: winston.Logform.TransformableInfo) => {
    const maxSize = 256 * 1024; // 256KB
    const logSize = Buffer.byteLength(JSON.stringify(info), 'utf8');
    if (logSize > maxSize) {
        info.message = `${(info.message as string).slice(0, maxSize - 100)}... [truncated]`;
    }

    return info;
});

const Loader = () => {
    const loggerFormat = winston.format.combine(
        winston.format.errors({ stack: true }),
        winston.format.metadata(),
        winston.format.timestamp(),
        truncateLogFormat(),
        winston.format.json()
    );

    const transports: winston.transport[] = [
        new winston.transports.Console({
            level: 'debug',
            format: winston.format.combine(
                winston.format.errors({ stack: true }),
                winston.format.metadata(),
                winston.format.timestamp(),
                winston.format.cli()
              )
        })
    ];

    logger.instance = console
}

export const logger: {
    instance: winston.Logger | Console;
    Loader: () => void;
} = {
    instance: new winston.Logger(),
    Loader,
}