import axios from "axios";

interface DashboardData {
  user: {
    first_name: string;
    last_name: string;
    role: string;
  };
  courses: {
    title: string;
    image: string;
    is_new?: boolean;
  }[];
}

interface ApiResponse {
  success: boolean;
  data?: DashboardData;
  errors?: any;
}

export const fetchDashboardData = async (
  token: string
): Promise<ApiResponse> => {
  try {
    if (!token) throw new Error("No access token found");

    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/dashboard`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("✅ AXIOS RAW RESPONSE:", response.data);

    // ✅ Handles both API formats
    const data = response.data?.data || response.data;

    return {
      success: true,
      data,
    };
  } catch (error: any) {
    console.error("❌ API ERROR:", error);

    return {
      success: false,
      errors: error.response?.data || { message: error.message },
    };
  }
};