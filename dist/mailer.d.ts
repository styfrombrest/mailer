interface IMailOptions {
    from: string;
    to: string;
    subject?: string;
    text?: string;
    html?: string;
}
interface ISendMailerOptions {
    host: string;
    port: number;
    secure?: boolean;
    auth: {
        user: string;
        pass: string;
    };
}
interface ISentMessageInfo {
    envelope: {
        from: string | false;
        to: string[];
    };
    messageId: string;
    accepted: string[];
    rejected: string[];
    pending?: string[];
    response: string;
}

declare const sendMail: (config: ISendMailerOptions, mailOptions: IMailOptions) => Promise<ISentMessageInfo>;

export { sendMail };
export type { IMailOptions, ISendMailerOptions, ISentMessageInfo };
