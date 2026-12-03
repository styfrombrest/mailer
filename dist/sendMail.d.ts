import { IMailOptions, ISendMailerOptions, ISentMessageInfo } from "./types";
export declare const sendMail: (config: ISendMailerOptions, mailOptions: IMailOptions) => Promise<ISentMessageInfo>;
