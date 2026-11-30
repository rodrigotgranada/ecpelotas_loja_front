'use client';

import React from 'react';
import { Plus, Pencil, Users, Search } from 'lucide-react';
import {
  LayoutContainer,
  Title,
  Text,
  Badge,
  Button,
  Input,
  Select,
  SelectOption,
  Spinner,
} from '@/shared/ui/components';
import { PDV_TEXTS } from '../../constants/pdv.constants';
import { usePdvStaff } from '../../hooks/usePdvStaff';
import { formatDateTimeBrt } from '../../utils/pdv.formatters';
import { PdvShell } from '../components/PdvShell';
import { StaffEditorModal } from '../components/StaffEditorModal';

export const PdvStaffFeature = () => {
  const {
    staffList,
    totalStaffCount,
    search,
    setSearch,
    roleFilter,
    setRoleFilter,
    statusFilter,
    setStatusFilter,
    hasActiveFilters,
    clearFilters,
    isLoading,
    isModalOpen,
    editingStaff,
    formState,
    isSaving,
    canManageAdmins,
    openCreateModal,
    openEditModal,
    closeModal,
    updateField,
    handleSubmit,
  } = usePdvStaff();

  return (
    <PdvShell>
      <LayoutContainer className="space-y-6">
        <LayoutContainer className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <LayoutContainer className="space-y-1">
            <Title level="h1" className="text-2xl font-extrabold text-text-primary">
              {PDV_TEXTS.STAFF_TITLE}
            </Title>
            <Text className="text-xs sm:text-sm text-text-secondary">
              {PDV_TEXTS.STAFF_SUBTITLE}
            </Text>
          </LayoutContainer>
          <Button variant="primary" onClick={openCreateModal}>
            <Plus className="w-4 h-4" />
            {PDV_TEXTS.STAFF_NEW_BTN}
          </Button>
        </LayoutContainer>

        <LayoutContainer className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <LayoutContainer className="md:col-span-6 relative flex items-center">
            <Search className="w-4 h-4 text-text-secondary absolute left-3.5 pointer-events-none" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={PDV_TEXTS.STAFF_SEARCH_PLACEHOLDER}
              className="pl-10"
            />
          </LayoutContainer>

          <LayoutContainer className="md:col-span-3">
            <Select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
              <SelectOption value="ALL">{PDV_TEXTS.STAFF_FILTER_ALL_ROLES}</SelectOption>
              <SelectOption value="OWNER">{PDV_TEXTS.ROLE_OWNER}</SelectOption>
              <SelectOption value="ADMIN">{PDV_TEXTS.ROLE_ADMIN}</SelectOption>
              <SelectOption value="STORE_MANAGER">{PDV_TEXTS.ROLE_STORE_MANAGER}</SelectOption>
              <SelectOption value="SELLER">{PDV_TEXTS.ROLE_SELLER}</SelectOption>
              <SelectOption value="STOCK_CLERK">{PDV_TEXTS.ROLE_STOCK_CLERK}</SelectOption>
              <SelectOption value="USER">{PDV_TEXTS.ROLE_USER}</SelectOption>
            </Select>
          </LayoutContainer>

          <LayoutContainer className="md:col-span-3">
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'ACTIVE' | 'INACTIVE')}
            >
              <SelectOption value="ALL">{PDV_TEXTS.STAFF_FILTER_ALL_STATUS}</SelectOption>
              <SelectOption value="ACTIVE">{PDV_TEXTS.STAFF_STATUS_ACTIVE}</SelectOption>
              <SelectOption value="INACTIVE">{PDV_TEXTS.STAFF_STATUS_INACTIVE}</SelectOption>
            </Select>
          </LayoutContainer>
        </LayoutContainer>

        {isLoading ? (
          <Spinner text={PDV_TEXTS.STAFF_LOADING} />
        ) : staffList.length === 0 ? (
          <LayoutContainer className="bg-surface border border-border rounded-2xl p-10 text-center space-y-3">
            <Users className="w-10 h-10 text-primary mx-auto opacity-80" />
            <Text className="text-sm text-text-secondary">
              {totalStaffCount > 0 ? PDV_TEXTS.STAFF_FILTER_EMPTY : PDV_TEXTS.STAFF_EMPTY}
            </Text>
            {hasActiveFilters && (
              <Button variant="ghost" onClick={clearFilters} className="text-xs mx-auto">
                {PDV_TEXTS.PRODUCTS_FILTER_CLEAR}
              </Button>
            )}
          </LayoutContainer>
        ) : (
          <LayoutContainer className="space-y-3">
            {staffList.map((member) => {
              const isLocal = member.authSource === 'LOCAL';
              return (
                <LayoutContainer
                  key={member.id}
                  className="bg-surface border border-border rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <LayoutContainer className="space-y-1">
                    <LayoutContainer className="flex flex-wrap items-center gap-2">
                      <Text as="span" className="text-sm font-bold text-text-primary">
                        {member.fullName}
                      </Text>
                      <Badge variant="primary">{member.role}</Badge>
                      <Badge variant={isLocal ? 'default' : 'warning'}>
                        {isLocal ? PDV_TEXTS.STAFF_SOURCE_LOCAL : PDV_TEXTS.STAFF_SOURCE_PORTAL}
                      </Badge>
                      <Badge variant={member.active ? 'success' : 'danger'}>
                        {member.active
                          ? PDV_TEXTS.STAFF_STATUS_ACTIVE
                          : PDV_TEXTS.STAFF_STATUS_INACTIVE}
                      </Badge>
                    </LayoutContainer>

                    <Text className="text-xs text-text-secondary">
                      {[member.email, member.cpf].filter(Boolean).join(' · ') || '-'} ·{' '}
                      {formatDateTimeBrt(member.lastLoginAt)}
                    </Text>
                  </LayoutContainer>

                  {member.role !== 'OWNER' && (
                    <Button
                      variant="outline"
                      onClick={() => openEditModal(member)}
                      className="text-xs self-start sm:self-center"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      {PDV_TEXTS.STAFF_EDIT_BTN}
                    </Button>
                  )}
                </LayoutContainer>
              );
            })}
          </LayoutContainer>
        )}
      </LayoutContainer>

      <StaffEditorModal
        isOpen={isModalOpen}
        editingStaff={editingStaff}
        formState={formState}
        isSaving={isSaving}
        canManageAdmins={canManageAdmins}
        onChangeField={updateField}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </PdvShell>
  );
};
