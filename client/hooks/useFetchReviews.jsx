import { useCallback } from 'react'
import axios from "axios"
import { useDispatch } from "react-redux"
import {setReviews} from "../src/redux/slices/userSlice.js"
const useFetchReviews = () => {
     //const token = localStorage.getItem("token");
     const serverUrl = import.meta.env.VITE_SERVER_URL;
     const dispatch = useDispatch();
     const userId = import.meta.env.VITE_USER_ID;
     const fetchReviews = useCallback(async ()=> {
        try {
            const response = await axios.get(`${serverUrl}/api/review/get/${userId}`
                // {
                //     headers: {
                //         Authorization: `Bearer ${token}`,
                //     },
                // },
            );
            if (response?.data?.success) {
                //dispatch(setSkills(response?.data?.skills));
                dispatch(setReviews(response.data.reviews));
                //console.log(response?.data?.reviews);
            }
        } catch (error) {
            console.log(error, "error in FetchReview");
        }
     }, [serverUrl,userId, dispatch]);
     return fetchReviews;
};

export default useFetchReviews;