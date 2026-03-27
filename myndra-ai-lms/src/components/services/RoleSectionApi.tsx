import axios from "axios";

interface RoleData {
  occupation: string;
}

// Submit role/occupation selection
export const submitRoleSelection = async (
  data: RoleData,
  token: string
) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}api/v1/role`, // adjust endpoint if needed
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