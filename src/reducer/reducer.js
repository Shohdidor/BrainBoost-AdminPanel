import { createSlice } from "@reduxjs/toolkit";
import { LoginAdmin } from "../api/api";

const initialState = {
    adminInfo : [],
    Allsections : [],
    loading : false 
}

export const adminSlice = createSlice ( {
    name : "admin", 
    initialState , 
    reducers : {},
    extraReducers : ( builder ) => {
        builder.
        addCase ( LoginAdmin.pending , ( state ) => {
            state.loading = true
        })
        .addCase ( LoginAdmin .fulfilled , ( state , action ) => {
            state .loading = false , 
            state . adminInfo = action . payload 
        })
        .addCase ( LoginAdmin . rejected , ( state ) => {
            state.loading = false
        })
    }
})


export const AdminLoginReducer = adminSlice . reducer ;
