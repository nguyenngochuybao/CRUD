
import { Form, Input, Modal } from "antd";
import { useEffect, useState } from "react";
import type { TStudent } from "../studentManegement";
import { StudentAPI } from "../../apis/students";

type TProps = {
  open: boolean;
  onCLose: () => void;
  editStudentId: string | number | null;
  onAddStudent: ( student: Omit<TStudent, "id"> ) => Promise<void>;
  onEditStudent: ( studentId: string | number,
    studentInfo: Omit<TStudent, "id"> ) => Promise<void>;

};


const StudentForm: React.FC<TProps> = ( { open, onCLose, editStudentId, onAddStudent, onEditStudent } ) =>
{

  const handleEditStudent = async ( studentID: string | number ) =>
  {
    try
    {
      const data = await StudentAPI.getStudentById( studentID );
      form.setFieldsValue( {
        name: data.name || "",
        age: data.age || "",
        email: data.email || "",
      } );
    } catch ( error )
    {
      console.error( error );
    }
  }

  const [ form ] = Form.useForm<Omit<TStudent, "id">>();
  const [ confirmLoading, setConfirmLoading ] = useState<boolean>( false );

  const onFinish = async ( values: Omit<TStudent, "id"> ) =>
  {
    if ( editStudentId )
    {
      setConfirmLoading( true );
      await onEditStudent( editStudentId, values );
      setConfirmLoading( false );
    }
    else
    {
      setConfirmLoading( true );
      await onAddStudent( values );
      setConfirmLoading( false );
    }
  }

  const handleOk = () =>
  {
    form.submit();
  };

  useEffect( () =>
  {
    if ( open )
    {
      form.resetFields();
    }
  }, [ open ] );

  useEffect( () =>
  {
    if ( open )
    {
      if ( editStudentId )
      {
        handleEditStudent( editStudentId );
      }
      else
      {
        form.resetFields();
      }
    }
  }, [ open ] )

  return (
    <Modal
      title={ editStudentId ? "Edit Student" : "Add Student" }
      open={ open }
      onOk={ handleOk }
      onCancel={ onCLose }
      confirmLoading={ confirmLoading }
    >
      <Form layout="vertical" form={ form } onFinish={ onFinish }>
        <Form.Item
          label="Full Name"
          name={ "name" }
          rules={ [ { required: true, message: "Please input your name!" } ] }
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Age"
          name={ "age" }
          rules={ [
            { required: true, message: "Please input your age!" },
            {
              type: "number",
              min: 1,
              max: 99,
              transform: ( value ) => +value,
              message: "Age must be between 0 and 150",
            },
          ] }
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Email"
          name={ "email" }
          rules={ [
            { required: true, message: "Please input your email!" },
            { type: "email", message: "The input is not valid E-mail!" },
          ] }
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default StudentForm;
