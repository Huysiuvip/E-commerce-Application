import { applyDecorators, UseGuards } from '@nestjs/common';
import { UserRole } from 'src/shared/types/user-role.enum';
import { Roles } from './role.decorator';
import { RolesGuard } from '../guards/role.guard';
import { AuthGuard } from '../guards/auth.guard';

export function RequiredRoles(...roles: UserRole[]) {
  return applyDecorators(Roles(...roles), UseGuards(AuthGuard, RolesGuard));
}
