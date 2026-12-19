import React, { ComponentType, memo } from 'react';
import { CurrentUser } from '../types';
import AccessDenied from '../components/AccessDenied';

type WithUserProps = {
  currentUser: CurrentUser | null;
};

/**
 * HOC ограничения доступа по ролям.
 *
 * @param WrappedComponent — защищаемый компонент;
 * @param allowedRoles — роли, которым разрешён доступ;
 * @param Fallback — необязательная кастомная заглушка вместо AccessDenied.
 *
 * Данные о пользователе передаются через пропсы (currentUser),
 * без использования React Context.
 */
export default function withAuthorization<P extends WithUserProps>(
  WrappedComponent: ComponentType<P>,
  allowedRoles: string[],
  Fallback: ComponentType = AccessDenied
) {
  const WithAuthorization = (props: P) => {
    const { currentUser, ...rest } = props;

    // Нет данных о пользователе — считаем неавторизованным
    if (!currentUser) {
      return <Fallback />;
    }

    // Достаточно хотя бы одной совпадающей роли
    const hasAccess = currentUser.roles.some((role) => allowedRoles.includes(role));

    if (!hasAccess) {
      return <Fallback />;
    }

    // Все пропсы прокидываются внутрь без изменений
    return <WrappedComponent {...(rest as P)} currentUser={currentUser} />;
  };

  // Сохраняем имя исходного компонента для отладки в DevTools
  WithAuthorization.displayName =
    `WithAuthorization(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  // memo: при неизменных пропсах перерендера не будет
  return memo(WithAuthorization);
}
