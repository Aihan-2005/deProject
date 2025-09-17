'use client';

import * as React from 'react';
import {
  Controller,
  FieldValues,
  UseFormReturn,
  ControllerProps,
}from 'react-hook-form';


interface FormProps<TFieldValues extends FieldValues = FieldValues>{
  children : React.ReactNode;
  form:UseFormReturn<TFieldValues>;
  onSubmit:(values:TFieldValues)=>void;
}

export function Form<TFieldValues extends FieldValues>({
  children,
  form,
  onSubmit,
}:FormProps<TFieldValues>){
  return(
    <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
      {children}
    </form>
  );
}

interface FormFieldProps  extends Omit<ControllerProps,'render'>{
  render:ControllerProps['render'];
}

export function FormField(props:FormFieldProps){
  return <Controller{...props}/>;
}



export function FormItem({children}:{children:React.ReactNode}){
  return <div className='flex flex-col gap-1'>{children}</div>
}

export function FormLabel({children}:{children:React.ReactNode}){
  return <label className='text-sm font-medium'>{children}</label>;
}

export function FormMessage({children}:{children:React.ReactNode}){
  if(!children) return null;
  return <p className='text-xs text-red-500'>{children}</p>
}

export function FormControl({children}:{children:React.ReactNode}){
  return <div>{children}</div>
}