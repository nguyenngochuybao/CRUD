import { Button, Flex, Popconfirm, Row, Table, message } from "antd";
import type { TableProps } from "antd";
import StudentForm from "../studentForm";
import { useState, useEffect } from "react";
import { StudentAPI } from "../../apis/students";
import { HttpStatusCode } from "axios";

export type TStudent = {
  id: string | number;
  name: string;
  age: number;
  email: string;
};

const StudentManagement = () =>
{
  const handleEditStudent = async ( studentID: string | number,
    studentInfo: Omit<TStudent, "id">
  ) =>
  {
    try
    {
      const response = await StudentAPI.updateStudent( studentID, studentInfo );
      if ( response.status === HttpStatusCode.Ok )
      {
        message.success( "Student updated successfully" );
        fetchStudents();
        handleCloseStudentForm();
      }
      else throw new Error( "" );
    } catch
    {
      message.error( "Failed to update student" );
    }
   }
  const [isLoadingForm, setIsLoadingForm] = useState<boolean>(false);
  const [isOpenStudentForm, setOPenStudentForm] = useState<boolean>(false);
  const [editStudentID, setEditStudentID] = useState<string | number | null>(
    null
  );
  const columns: TableProps<TStudent>["columns"] = [
    {
      title: "FUll Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Age",
      dataIndex: "age",
      key: "age",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => {
        return (
          <Flex gap={10}>
            <Button type="primary" onClick={() => handleClickEdit(record.id)}>
              Edit
            </Button>
            <Popconfirm
              title="Delete Student"
              description="Are you sure to delete this Student"
              okText="Yes"
              cancelText="No"
              onConfirm={()=> handleDeleteStudent(record.id)}
            >
              <Button color="danger" variant="outlined">
                Delete
              </Button>
            </Popconfirm>
          </Flex>
        );
      },
    },
  ];

  const handleDeleteStudent = async ( studentID: string | number ) =>
  {
    try
    {
      const response = await StudentAPI.deleteStudent( studentID );
      if ( response.status === HttpStatusCode.Ok )
      {
        message.success( "Student deleted successfully" );
        fetchStudents();
      }
      else throw new Error( "" );
    } catch
    {
      message.error( "Failed to delete student" );
    }
  }
  const handleClickEdit = (idStudent: string | number) => {
    setEditStudentID(idStudent);
    setOPenStudentForm(true);
  };
  const handleCloseStudentForm = () => {
    setEditStudentID(null);
    setOPenStudentForm(false);
  };

  const [students, setStudents] = useState<TStudent[]>([]);

  const fetchStudents = async () => {
    try {
      setIsLoadingForm(true);
      const data = await StudentAPI.getStudentAPI();
      setStudents(data);
    } catch (error) {
      console.error(error);
      message.error("Failed to fetch students");
    } finally {
      setIsLoadingForm(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAddStudent = async (student: Omit<TStudent, "id">) => {
    try {
      const response = await StudentAPI.createStudent(student);
      if (response.status === HttpStatusCode.Created) {
        message.success("Student added successfully");
        fetchStudents();
        handleCloseStudentForm();
      } else throw new Error("");
    } catch {
      message.error("Failed to add student");
    }
  };

  return (
    <div>
      <Row>
        <Button type="primary" onClick={() => setOPenStudentForm(true)}>
          Add Student
        </Button>
      </Row>
      <Table<TStudent>
        columns={columns}
        dataSource={students}
        rowKey={"id"}
        loading={isLoadingForm}
      />
      <StudentForm
        open={isOpenStudentForm}
        onCLose={handleCloseStudentForm}
        editStudentId={editStudentID}
        onAddStudent={ handleAddStudent }
        onEditStudent={ handleEditStudent }
      />
    </div>
  );
};

export default StudentManagement;
