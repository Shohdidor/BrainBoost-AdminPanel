import { configureStore } from "@reduxjs/toolkit";
import { AdminLoginReducer } from "../reducer/reducer";
import { SectionsReducer } from "../reducer/sectionsreducer";
import { StatisticsReducer } from "../reducer/statistics";
import { TopicReducer } from "../reducer/topicReducer";

export const store = configureStore ( {
    reducer : {
        topics : TopicReducer ,
        statistics : StatisticsReducer,
        sectionsdata : SectionsReducer,
        admin : AdminLoginReducer
    }
})