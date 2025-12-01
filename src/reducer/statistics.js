import { createSlice } from "@reduxjs/toolkit"
import { getStatisticsData } from "../api/api"

const initialState = {
    statisticsData : [],
    loading : false 
}

export const statisticsSlice = createSlice ( {
    name : "statistics" ,
    initialState, 
    reducers : {},
    extraReducers : ( builder ) => {
        builder . 
        addCase ( getStatisticsData . pending , ( state ) => {
            state . loading = true 
        })
        . addCase ( getStatisticsData . fulfilled , ( state , action ) => {
            state . loading = false , 
            state . statisticsData = action . payload 
        })
        . addCase ( getStatisticsData . rejected , ( state ) => {
            state . loading = false
        })
    }
}) 

export const StatisticsReducer = statisticsSlice . reducer ;