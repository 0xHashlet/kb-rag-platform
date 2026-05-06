import { Injectable } from "@nestjs/common";
import { ModelConfigSummary } from "./types/model-config-summary.type";

@Injectable()
export class LlmGatewayService {
  configs(): ModelConfigSummary[] {
    // 统一模型网关先暴露配置边界；后续真实 chat、embedding、rerank 调用都必须从这里进入。
    return [{ id: "model_mock_chat", provider: "mock", model: "mock-chat", kind: "chat", isDefault: true }];
  }
}
