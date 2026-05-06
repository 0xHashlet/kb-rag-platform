export class CreateUserDto {
  email!: string;
  name!: string;
  departmentId?: string;
  roleIds?: string[];
}
