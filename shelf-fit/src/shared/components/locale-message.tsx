import React from 'react';
import { useTranslation } from 'react-i18next';

interface LocaleMessageProps {
  path: string;
}

export const LocaleMessage: React.FC<LocaleMessageProps> = props => {
  const { t } = useTranslation();
  return <>{t(props.path)}</>
};
