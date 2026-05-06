export class CreateRoleDto {
  code!: string;
  name!: string;
  permissionIds?: string[];
}
