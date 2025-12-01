import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosRequest } from "../utils/axiosRequest";

export const LoginAdmin = createAsyncThunk(
  "login/LoginAdmin",
  async (logged) => {
    try {
      const response = await axiosRequest.post("/auth/login", logged);
      return response.data;
    } catch (error) {
      console.error(error);
    }
  }
);

export const getAllSections = createAsyncThunk(
  "sections/getAllSections",
  async () => {
    try {
      const response = await axiosRequest.get("/sections");
      return response.data;
    } catch (error) {
      console.error(error);
    }
  }
);

export const postSections = createAsyncThunk(
  "sections/postSections",
  async (newSection) => {
    try {
      const response = await axiosRequest.post("/sections", newSection);
      return response.data;
    } catch (error) {
      console.error(error);
    }
  }
);

export const editSections = createAsyncThunk(
  "sections/editSections",
  async ({ id, name }) => {
    try {
      const response = await axiosRequest.put("/sections/" + id, {
        name,
      });
      return response.data;
    } catch (error) {
      console.error();
    }
  }
);

export const getStatisticsData = createAsyncThunk(
  "statistics/getStatisticsData",
  async () => {
    try {
      const response = await axiosRequest.get("/statistics");
      return response.data;
    } catch (error) {
      console.error(error);
    }
  }
);

export const getTopicData = createAsyncThunk(
  "topics/getTopicData",
  async () => {
    try {
      const resposne = await axiosRequest.get("/topics");
      return resposne.data;
    } catch (error) {
      console.error(error);
    }
  }
);
export const getTopicDataById = createAsyncThunk(
  "topics/getTopicDataById",
  async (id) => {
    try {
      const resposne = await axiosRequest.get("/topics/" + id );
      return resposne.data;
    } catch (error) {
      console.error(error);
    }
  }
);

export const postTopicById = createAsyncThunk (
  "topics/postTopicById" ,
  async ( newObj ) => {
    try {
      const res = await axiosRequest . post ("/topics" , newObj )
      return res . data 
    } catch (error) {
      console.error(error);
    }
  }
)

console.log ( "" )
