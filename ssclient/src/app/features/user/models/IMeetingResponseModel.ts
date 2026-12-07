export interface IMeetingResponseModel {
    message: string,
    data: {
        id: number,
        status: string,
        date: string,
        meeting_type: string,
        offerer: string,
        adverter: string,
        adverter_approval: string,
        offerer_approval: string
    }
}