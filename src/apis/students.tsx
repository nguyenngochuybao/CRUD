import axios from "axios";
// Define the TStudent type or import it from your types file
export type TStudent = {
  id: string | number;
  name: string;
  age: number;
  // Add other student properties as needed
};


const API_STUDENTS_URL = "http://localhost:3001/students";

export const StudentAPI = {
  getStudentAPI: async () =>
  {
    const response = await axios.get( API_STUDENTS_URL );
    return response.data;
  },
  createStudent: async ( student: Omit<TStudent, "id"> ) =>
  {
    const response = await axios.post( API_STUDENTS_URL, student );
    return response;
  },
  getStudentById: async ( studentID: string | number ) =>
  {
    const response = await axios.get( `${ API_STUDENTS_URL }/${ studentID }` );
    return response.data;
  },
  updateStudent: async ( studentID: string | number,
    studentInfo: Omit<TStudent, "id">
  ) =>
  {
    const response = await axios.put( `${ API_STUDENTS_URL }/${ studentID }`, studentInfo );
    return response;
  },
  deleteStudent: async ( studentID: string | number ) =>
  {
    const response = await axios.delete( `${ API_STUDENTS_URL }/${ studentID }` );
    return response;
  },
};
