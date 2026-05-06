import { Button, Card, Form, Input, Typography } from "antd";

export function LoginPage() {
  return (
    <div className="login-page">
      <Card className="login-card">
        <Typography.Title level={3}>登录</Typography.Title>
        <Form layout="vertical" initialValues={{ email: "admin@example.com" }}>
          <Form.Item label="邮箱" name="email">
            <Input />
          </Form.Item>
          <Form.Item label="密码" name="password">
            <Input.Password />
          </Form.Item>
          <Button type="primary" block>
            登录
          </Button>
        </Form>
      </Card>
    </div>
  );
}
