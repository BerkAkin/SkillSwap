export interface IToastMessage {
    id: number,
    message: string,
    type: 'success' | 'fail' | 'info',
}