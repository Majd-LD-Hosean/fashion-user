export type TENUM = {
  [key: string]: TENUMData
}

export type TENUMData = {
  name: string
  value: string
}
export const ROLES_ENUM: TENUM = {
  SUPER_ADMIN: {
    name: 'مدير',
    value: 'SuperAdmin',
  },
  TEACHER: {
    name: 'أستاذ',
    value: 'Teacher',
  },
  TEACHER_ASSISTANT: {
    name: 'مساعد أستاذ',
    value: 'TeacherAssistant',
  },
  DATA_ENTRY: {
    name: 'مدخل بيانات',
    value: 'DataEntry',
  },
}

export const CONTACT_INFO_TYPE_ENUM: TENUM = {
  PHONE: {
    name: 'رقم الهاتف',
    value: 'Phone',
  },
  WHATSAPP: {
    name: 'واتساب',
    value: 'Whatsapp',
  },
  FACEBOOK: {
    name: 'فيسبوك',
    value: 'Facebook',
  },
  TELEGRAM: {
    name: 'تيليغرام',
    value: 'Telegram',
  },
  YOUTUBE: {
    name: 'يوتيوب',
    value: 'Youtube',
  },
  LOCATION: {
    name: 'عنوان',
    value: 'Location',
  },
}
