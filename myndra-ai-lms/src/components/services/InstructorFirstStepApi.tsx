import axios from "axios";

export interface FirstStepData {
  first_name: string;
  last_name: string;
  bio: string;
  expertise: string;
  years_of_experience: string | number;
  professional_headline: string;
  teaching_type: string;
}

export const submitFirstStepSelection = async (
  data: FirstStepData,
  token: string
) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/instructor/first-step`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return { success: true, data: response.data };
  } catch (error: any) {
    return {
      success: false,
      errors: error.response?.data,
    };
  }
};
