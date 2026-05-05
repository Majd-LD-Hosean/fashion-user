
// import { useState, useEffect, useMemo } from 'react';
// import { DecodedJWT, LoginResponseDto } from '@/api/auth/auth.dto'
// import { AUTH_ENDPOINTS } from '@/api/auth/auth.endpoints';
// import { axiosIns } from '@/lib/axios';


// // const [token, setToken] = useState<string | null>(null);
// // const [userData, setUserDataState] = useState<LoginResponseDto | null>(null)
// // const isLoggedIn = useMemo(() => !!token, [token]);

// // Function to set user data in localStorage
// export const Initialize = (access_token: string, refresh_token: string) => {
//     SetAccessToken(access_token);
//     SetRefreshToken(refresh_token);
//     // SetUserData(userData)
// };

// export const SetAccessToken = (tk: string) => {
//     console.log(tk);

//     localStorage.setItem('access_token', tk);

// }
// export const SetRefreshToken = (ref_tk: string) => {
//     localStorage.setItem('refresh_token', ref_tk);

// }

// export const RefreshToken = async () => {
//     console.log("in refersh");
//     try {
//         const response = await axiosIns.post<{ data: LoginResponseDto }>(AUTH_ENDPOINTS.REFRECH_TOKEN,
//             {
//                 accessToken: GetAccessToken(),
//                 refreshToken: GetRefreshToken(),
//             })

//         const { accessToken, refreshToken } = response.data.data

//         // if (!accessToken)
//         //     LogOut()

//         if (accessToken && refreshToken) {
//             SetAccessToken(accessToken)
//             SetRefreshToken(refreshToken)

//         }

//         return response.data
//     }
//     catch (error) {
//         // LogOut()
//         // location.href = '/login'
//     }
// }

// export const GetRefreshToken = () => {
//     const refreshToken = localStorage.getItem('refresh_token')
//     if (refreshToken)
//         return refreshToken
//     else null
// }

// export const GetAccessToken = () => {
//     const accessToken = localStorage.getItem('access_token')
//     if (accessToken)
//         return accessToken
//     else return null
// }

// export const CanAccess = (permission: string) => getUserPermissons()?.some(r => {
//     // console.log(r, permission, getUserPermissons());
//     return r.toLocaleLowerCase() == permission.toLocaleLowerCase()
// })
// export const IsLoggedIn = () => {
//     return !!GetAccessToken()
// }
// export const LogOut = () => {
//     localStorage.removeItem('access_token')
//     localStorage.removeItem('refresh_token')
//     // location.href = '/login'
// }

// export const GetDecodedJwt = () => {
//     const token = localStorage.getItem('access_token')
//     if (token)
//         return decode<DecodedJWT>(token)
//     else return null
// };
// console.log(GetDecodedJwt());

// export const getTokenExpiration = () => GetDecodedJwt()?.exp
// export const getUserPermissons = () => GetDecodedJwt()?.scopes;
// export const getUserName = () => GetDecodedJwt()?.uname;
// export const getPermission = () => GetDecodedJwt()?.scopes[0];

