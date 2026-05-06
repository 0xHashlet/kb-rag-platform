import { Controller, Get } from "@nestjs/common";
import { UsageLogsService } from "./usage-logs.service";

@Controller("usage-logs")
export class UsageLogsController {
  constructor(private readonly usageLogsService: UsageLogsService) {}

  @Get()
  list() {
    return this.usageLogsService.list();
  }
}
