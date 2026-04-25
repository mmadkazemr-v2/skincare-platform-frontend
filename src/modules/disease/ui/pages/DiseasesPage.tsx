'use client';

import React from 'react';
import { useDiseases } from '../hooks/useDiseases';
import { DiseaseList } from '../components/DiseaseList';
import { PageHeader } from '@/shared/ui/layout/page-header';
import { Container } from '@/shared/ui/layout/container';
import { Section } from '@/shared/ui/layout/section';

export const DiseasesPage: React.FC = () => {
  const { data: diseases = [], isLoading } = useDiseases();

  return (
    <Container>
      <Section>
        <PageHeader
          title="بیماری‌های پوستی"
          description="مشاهده و مدیریت بیماری‌های پوستی"
        />
        <DiseaseList
          diseases={diseases}
          isLoading={isLoading}
          onDiseaseClick={(disease) => {
            console.log('Disease clicked:', disease.name);
          }}
        />
      </Section>
    </Container>
  );
};
