import { useCallback } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setSkills } from "../src/redux/slices/userSlice.js";

const useFetchSkills = () => {
  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const userId = import.meta.env.VITE_USER_ID;

  const dispatch = useDispatch();

  const fetchSkills = useCallback(async () => {
    try {
      if (!serverUrl) {
        console.error("VITE_SERVER_URL is missing!");
        return;
      }

      if (!userId || userId === "undefined") {
        console.error("VITE_USER_ID is missing or undefined!");
        return;
      }

      const response = await axios.get(
        `${serverUrl}/api/skill/get-skills-admin/${userId}`
      );

      if (response?.data?.success) {
        dispatch(setSkills(response.data.skills || []));
      }
    } catch (error) {
      console.error(
        "Fetch Skills Error:",
        error.response?.data || error.message
      );
    }
  }, [serverUrl, userId, dispatch]);

  return fetchSkills;
};

export default useFetchSkills;
