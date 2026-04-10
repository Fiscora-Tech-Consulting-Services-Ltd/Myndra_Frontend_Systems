import axios from "axios";

export interface DashboardResponse {
  success: boolean;
  data?: any;
  error?: any;
}

export const fetchInstructorDashboard = async (
  token: string
): Promise<DashboardResponse> => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/instructor/dashboard`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return {
      success: true,
      data: response.data,
    };
  } catch (error: any) {
    console.error(
      "Dashboard fetch error:",
      error?.response?.data || error
    );

    return {
      success: false,
      error: error?.response?.data || "Failed to fetch dashboard",
    };
  }
};
