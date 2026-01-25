import { Form, Input, Button, Card, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';

const { Title } = Typography;

type TFormData = {
  username: string;
  password: string;
}

export default function LoginPage() {
  const [form] = Form.useForm();

  const onFinish = (values: TFormData) => {
    console.log('Login values:', values);
    message.success('Login successful!');
  };

  return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <Card
            style={{
              width: 400,
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              borderRadius: '8px'
            }}
        >
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <Title level={2} style={{ marginBottom: '8px' }}>Welcome Back</Title>
            <p style={{ color: '#666' }}>Please login to your account</p>
          </div>

          <Form
              form={form}
              name="login"
              onFinish={onFinish}
              layout="vertical"
              autoComplete="off"
          >
            <Form.Item
                label="Username"
                name="username"
                rules={[
                  { required: true, message: 'Please input your username!' },
                  { min: 3, message: 'Username must be at least 3 characters' }
                ]}
            >
              <Input
                  prefix={<UserOutlined />}
                  placeholder="Enter your username"
                  size="large"
              />
            </Form.Item>

            <Form.Item
                label="Password"
                name="password"
                rules={[
                  { required: true, message: 'Please input your password!' },
                  { min: 6, message: 'Password must be at least 6 characters' }
                ]}
            >
              <Input.Password
                  prefix={<LockOutlined />}
                  placeholder="Enter your password"
                  size="large"
              />
            </Form.Item>

            <Form.Item>
              <Button
                  type="primary"
                  htmlType="submit"
                  block
                  size="large"
                  style={{ marginTop: '8px' }}
              >
                Log In
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </div>
  );
}