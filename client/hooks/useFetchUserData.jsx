import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setLoading,
  setUserData,
} from "../src/redux/slices/userSlice";

const useFetchUserData = () => {
  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const userId = import.meta.env.VITE_USER_ID;

  const loading = useSelector((state) => state.user.loading);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUserData = async () => {
      if (!userId || loading) return;

      dispatch(setLoading(true));

      try {
        const response = await axios.get(
          `${serverUrl}/api/user/current-user/${userId}`
        );

        if (response.data?.success) {
          dispatch(setUserData(response.data.user));
        }
      } catch (error) {
        console.error(
          "Fetch User Data Error:",
          error.response?.data || error.message
        );
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchUserData();
  }, [serverUrl, userId, dispatch]);
};
export default useFetchUserData;