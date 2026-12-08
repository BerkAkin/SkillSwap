export interface IMeetingResponseModel {
    message: string,
    data: {
        id: number,
        status: string,
        date: string,
        meeting_type: string,
        offerer: string,
        adverter: string,
        your_approval: string,
        buddy_approval: string
    }
}