import { Button, Card, Input, List, Select, Space, Tag, Typography } from "antd";

const messages = [
  { role: "user", content: "年假如何计算？" },
  {
    role: "assistant",
    content: "根据员工手册第 3 章，年假按入职年限分档计算。",
    citations: ["员工手册.pdf · 第 3 章 · chunk_102"]
  }
];

export function ChatPage() {
  return (
    <Space direction="vertical" size={16} className="page-stack">
      <div>
        <Typography.Title level={3}>问答</Typography.Title>
        <Typography.Text type="secondary">当前页面使用 mock 数据，后续接入 SSE 与权限感知检索。</Typography.Text>
      </div>
      <Card>
        <Space>
          <Select value="kb_policy" style={{ width: 240 }} options={[{ value: "kb_policy", label: "制度知识库" }]} />
          <Tag color="green">权限过滤已预留</Tag>
          <Tag color="blue">引用溯源已预留</Tag>
        </Space>
      </Card>
      <Card className="chat-window">
        <List
          dataSource={messages}
          renderItem={(item) => (
            <List.Item>
              <List.Item.Meta
                title={item.role === "user" ? "用户" : "助手"}
                description={
                  <Space direction="vertical">
                    <Typography.Text>{item.content}</Typography.Text>
                    {item.citations?.map((citation) => <Tag key={citation}>{citation}</Tag>)}
                  </Space>
                }
              />
            </List.Item>
          )}
        />
      </Card>
      <Card>
        <Space.Compact className="ask-bar">
          <Input placeholder="请输入问题，后续将通过 SSE 流式回答" />
          <Button type="primary">发送</Button>
        </Space.Compact>
      </Card>
    </Space>
  );
}
