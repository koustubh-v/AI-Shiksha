import 'reflect-metadata';
import { ROLES_KEY, Roles } from './roles.decorator';
import { Role } from '../../enums/role.enum';

describe('Roles decorator', () => {
  it('stores allowed roles metadata under ROLES_KEY', () => {
    class TestController {
      @Roles(Role.ADMIN, Role.INSTRUCTOR)
      handler() {}
    }

    const metadata = Reflect.getMetadata(ROLES_KEY, TestController.prototype.handler);
    expect(metadata).toEqual([Role.ADMIN, Role.INSTRUCTOR]);
  });
});
