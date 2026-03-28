import axios from "axios";

interface SkillsData {
  skills: string[]; // adjust according to your backend
}

// Submit skills selection
export const submitSkills = async (data: SkillsData, token: string) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/skills`, // using env variable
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
    const errors = error.response?.data || { message: error.message };
    return { success: false, errors };
  }
};