import { useMutation } from "@tanstack/react-query";
import { Button, Form, Input } from "antd";
import { useNavigate } from "react-router-dom";
import { register } from "../auth";

const Register = () => {
  const onFinish = (values) => {
    loginMutation.mutate(values);
  };
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: register,
    onSuccess: (data) => {
      navigate("/na");
    },
  });

  return (
    <Form
      layout="vertical"
      name="basic"
      style={{ maxWidth: 600 }}
      initialValues={{ remember: true }}
      onFinish={onFinish}
      autoComplete="off"
    >
      <Form.Item
        label="Email"
        name="email"
        rules={[{ required: true, message: "Please input your username!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Name"
        name="name"
        rules={[{ required: true, message: "Please input your name!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Password"
        name="password"
        rules={[{ required: true, message: "Please input your password!" }]}
      >
        <Input.Password />
      </Form.Item>

      <Form.Item label={null}>
        <Button type="primary" htmlType="submit">
          Submit
        </Button>
      </Form.Item>
    </Form>
  );
};

export default Register;
