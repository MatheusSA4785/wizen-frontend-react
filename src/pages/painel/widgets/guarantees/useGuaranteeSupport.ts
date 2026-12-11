/**
 * Hooks auxiliares de filtro de usuário e polling de cobranças Mercado Pago para `GarantiasPanel`.
 */
import { useEffect, useMemo, useState } from "react";
import type { AdminUserListItem, OfertaGarantia } from "../../types/homePanel.types";
import { hasPendingMercadoPagoOffer, offersSnapshot } from "./guaranteePanelHelpers";

export function useGuaranteeUserOptions(
  enabled: boolean,
  committedQuery: string,
  fetchUsers: (params: { search?: string; size: number }) => Promise<{ items: AdminUserListItem[] }>,
) {
  const [selectedUser, setSelectedUser] = useState<AdminUserListItem | null>(null);
  const [userOptions, setUserOptions] = useState<AdminUserListItem[]>([]);
  const [userLoading, setUserLoading] = useState(false);

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      if (!enabled) {
        setUserOptions([]);
        setSelectedUser(null);
        return;
      }
      setUserLoading(true);
      void fetchUsers({ search: committedQuery || undefined, size: 20 })
        .then((page) => {
          if (active) setUserOptions(page.items);
        })
        .catch(() => {
          if (active) setUserOptions([]);
        })
        .finally(() => {
          if (active) setUserLoading(false);
        });
    });
    return () => {
      active = false;
    };
  }, [committedQuery, enabled, fetchUsers]);

  const userFilterOptions = useMemo(
    () =>
      selectedUser
        ? [selectedUser, ...userOptions.filter((item) => item.id !== selectedUser.id)]
        : userOptions,
    [selectedUser, userOptions],
  );

  function selectUser(value: string): void {
    setSelectedUser(
      value ? (userFilterOptions.find((item) => item.id === Number(value)) ?? null) : null,
    );
  }

  return {
    selectedUser,
    setSelectedUser,
    userFilterOptions,
    userLoading,
    selectUser,
  };
}

export function useMercadoPagoOfferPolling(
  enabled: boolean,
  offers: OfertaGarantia[],
  fetchOffers: () => Promise<OfertaGarantia[]>,
  onUpdated: (updated: OfertaGarantia[]) => void,
) {
  useEffect(() => {
    if (!enabled || !hasPendingMercadoPagoOffer(offers)) return;
    let active = true;
    const intervalId = window.setInterval(() => {
      void fetchOffers()
        .then((updated) => {
          if (active && offersSnapshot(offers) !== offersSnapshot(updated)) {
            onUpdated(updated);
          }
        })
        .catch(() => undefined);
    }, 5000);
    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, [enabled, fetchOffers, offers, onUpdated]);
}
