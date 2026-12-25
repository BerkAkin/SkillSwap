import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints';
import { tap } from 'rxjs';
import { IUserDataModel } from '../models/IUserDataModel';
import { IUserDataResponseModel } from '../models/IUserDataResponseModel';
import { IUserInfoUpdateResponseModel } from '../models/IUserInfoUpdateResponseModel';

@Injectable({
    providedIn: "root"
})

export class UserInfoService {

    constructor(private httpClient: HttpClient) { }
    userdata = signal<IUserDataModel | null>(null);

    loadUserData() {
        const token = localStorage.getItem('ss-access-token');

        if (!token || this.userdata() !== null) {
            return;
        }

        return this.httpClient.get<IUserDataResponseModel>(API_ENDPOINTS.me.info)
            .pipe(tap((response) => {
                if (response)
                    this.userdata.set(response.data);
            }))
            .subscribe();

    }


    updateInfo(field: string, fieldValue: string) {
        return this.httpClient.put<IUserInfoUpdateResponseModel>(API_ENDPOINTS.me.info, { type: field, value: fieldValue })
    }

}
