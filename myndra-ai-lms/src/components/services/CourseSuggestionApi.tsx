import axios from "axios";

interface FirstPageData {
  field_of_interest: string;
  manages_people: boolean;
}

// Submit first page of course suggestions
export const submitFirstPageSuggestion = async (data: FirstPageData, token: string) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}api/v1/suggestions/first-page/`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    return { success: true, data: response.data };
  } catch (error: any) {
    const errors = error.response?.data;
    return { success: false, errors };
  }
};