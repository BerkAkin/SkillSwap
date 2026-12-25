import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { catchError, map, Observable, of, switchMap, tap } from 'rxjs';
import { ILoginRequest } from '../models/ILoginRequest';
import { ILoginResponse } from '../models/ILoginResponse';
import { IRegisterRequest } from '../models/IRegisterRequest';
import { IRegisterResponse } from '../models/IRegisterResponse';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints';
import { UserInfoService } from '../../user/services/user-info-service';


@Injectable({ providedIn: 'root' })

export class AuthService {

    constructor(private http: HttpClient, private userInfoService: UserInfoService) { }

    private authenticated = signal<boolean>(false);
    public isAuthenticated = this.authenticated.asReadonly();

    register(data: IRegisterRequest): Observable<IRegisterResponse> {
        return this.http.post<IRegisterResponse>(API_ENDPOINTS.auth.register, data);
    }

    login(data: ILoginRequest): Observable<ILoginResponse> {
        return this.http.get(API_ENDPOINTS.auth.csrf).pipe(
            switchMap(() =>
                this.http.post<ILoginResponse>(
                    API_ENDPOINTS.auth.login,
                    data
                )
            ),
            switchMap(response =>
                this.userInfoService.loadUserData().pipe(
                    tap(() => this.authenticated.set(true)),
                    map(() => response)
                )
            )
        );
    }

    logout() {
        return this.http.post(API_ENDPOINTS.auth.logout, {}).pipe(
            tap(() => {
                this.authenticated.set(false);
                this.userInfoService.userdata.set(null);
            })
        )
    }

    initializeSession() {
        return this.userInfoService.loadUserData().pipe(
            tap(() => {
                this.authenticated.set(true);
            }),
            catchError(() => {
                this.authenticated.set(false);
                this.userInfoService.userdata.set(null);
                return of(null);
            })
        );
    }
}
