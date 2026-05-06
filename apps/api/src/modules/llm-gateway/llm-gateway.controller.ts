import { Controller, Get } from "@nestjs/common";
import { LlmGatewayService } from "./llm-gateway.service";

@Controller("model-config")
export class LlmGatewayController {
  constructor(private readonly llmGatewayService: LlmGatewayService) {}

  @Get("configs")
  configs() {
    return this.llmGatewayService.configs();
  }
}
