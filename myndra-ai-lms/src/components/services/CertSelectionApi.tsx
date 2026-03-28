import axios from "axios";

interface Certification {
  id: number;
  name: string;
  organization: string;
  image: string;
}

export const submitCertSelection = async (
  data: { certifications: Certification[] }, // ✅ FIXED TYPE
  token: string
) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}api/v1/cert`,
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
    return {
      success: false,
      errors: error.response?.data,
    };
  }
};