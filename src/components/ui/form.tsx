'use client';

import * as React from 'react';
import {
  Controller,
  FieldValues,
  ControllerProps,
  FormProvider,
  UseFormReturn,
} from 'react-hook-form';

interface FormProps<TFieldValues extends FieldValues = FieldValues> {
  children: React.ReactNode;
  form: UseFormReturn<TFieldValues>;
}

export function Form<TFieldValues extends FieldValues>({
  children,
  form,
}: FormProps<TFieldValues>) {
  return <FormProvider {...form}>{children}</FormProvider>;
}

interface FormFieldProps extends Omit<ControllerProps, 'render'> {
  render: ControllerProps['render'];
}

export function FormField(props: FormFieldProps) {
  return <Controller {...props} />;
}

export function FormItem({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-1">{children}</div>;
}

export function FormLabel({ children }: { children: React.ReactNode }) {
  return <label className="text-sm font-medium">{children}</label>;
}

export function FormMessage({ children }: { children: React.ReactNode }) {
  if (!children) return null;
  return <p className="text-xs text-red-500">{children}</p>;
}

export function FormControl({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>;
}
