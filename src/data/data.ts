export type ApiMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface ApiDocumentationItem {
  id: string;
  title: string;
  description: string;
  api_route: string;
  method: ApiMethod;
  note?: string;
  body_request?: Record<string, any> | null;
  body_response?: Record<string, any> | null;
}

export const apiData: ApiDocumentationItem[] = [
  {
    id: "add-course-to-path",
    title: "اضافه کردن دوره به مسیر",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course_path/add_course",
    method: "POST",

    note: " ارسال توکن ادمین اصلی الزامیست و اینکه ایدی ها باید عدد باشن  ",

    body_request: {
      pathListId: 1,
      courseId: 2,
      number_course_tutorial: 1,
    },

    body_response: {
      success: true,
      message: "addCourseToPath successfully",
      data: {
        // id: 1,
        // username: "john_doe",
        // email: "john@example.com",
        // createdAt: "2026-11-26T10:00:00.000Z"
      },
    },
  },

  {
    id: "get-course-path",
    title: "دریافت دوره های یک  مسیر",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/get_course_path",
    method: "POST",

    note: "عدد باشه ایدی ها ",

    body_request: {
      pathListId: 1,
    },

    body_response: {
      success: true,
      data: [
        [
          {
            id: 29,
            numberSort: 1,
            course: {
              id: 14,
              title: "ali",
              description: "آموزش TypeScript از مقدماتی تا پیشرفته",
              image_ulr: "/uploads/6971989c-4c51-4a75-a80e-84aaa333285f.webp",
              is_published: "yes",
              created_at: "2026-11-26T03:05:30.073Z",
              updated_at: "2026-11-26T03:05:30.073Z",
              deleted_at: null,
            },
          },
          {
            id: 32,
            numberSort: 3,
            course: {
              id: 13,
              title: "ali",
              description: "آموزش TypeScript از مقدماتی تا پیشرفته",
              image_ulr: "/uploads/ec1dde98-7483-405d-8bd1-bdcc6093429f.webp",
              is_published: "yes",
              created_at: "2026-11-26T03:05:24.716Z",
              updated_at: "2026-11-26T03:05:24.716Z",
              deleted_at: null,
            },
          },
        ],
      ],
    },
  },
  {
    id: "delete-course-to-path",
    title: "حذف کردن دوره از مسیر",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course_path/delete_course_path",
    method: "DELETE",

    note: "عدد باشه ایدی ها ",

    body_request: {
      coursePathListId: 1,
    },

    body_response: {
      success: true,
      message: "deleteCourseToPath successfully",
    },
  },
  {
    id: "change-course-number",
    title: "جابجا کردن دوره در مسیر",
    description:
      "ببین اگه روزی ترتیب دوره ها در مسیر جابجا شد میتونی به این مسیر درخواست بزنی اگه دقت کرده باشی در مسیر دوره ها رو که دریافت میکنی ایدی هم دریافت میکنی",
    api_route: "/api/course_path/change_course_path",
    method: "POST",

    note: "عدد باشه ایدی ها ",

    body_request: {
      fristID: 1,
      secondID: 23,
    },

    body_response: {
      success: true,
      message: "successfully",
    },
  },
  {
    id: "add-course",
    title: "ایجاد دوره ",
    description: "nothing",
    api_route: "/api/course/create_course",
    method: "POST",

    note: "ببین موقعی که یه دیتارو میخوای ارسال کنی یه فیلد برای کاور دوره به نام image_url. این تمام همونطوری که حاج حسین گفت ممکنه هر step ممکنه چندین تا عکس داشته باشه برا اوین باید یه فیلد داینامیک داشته باشی به نام step_*_images. ببین اون ستاره بجاش باید به ازای هر step  که ایجاد میشه عدد گذاشته بشه مثلا برای step شماره یک فیلدش از صفر شده میشه یعنی این step_0_images و اینکه یادت باشه همیشه از سفر شروع میشه برای ایجاد کردن step در هر دوره. و اینکه هر step حداکثر ۱۰ تا عکس رو میتونه بگیره .",

    body_request: {
      title: "دوره جامع آموزش TypeScript",
      description: "آموزش TypeScript از مقدماتی تا پیشرفته",
      is_published: "yes",
      steps: [
        {
          step_title: "مقدمات TypeScript",
          step_description: "آشنایی با TypeScript و تفاوت آن با JavaScript",
          project_description: "ساخت اولین پروژه TypeScript",
          rules_description: "تمرین و یادگیری مفاهیم پایه",
          is_published: "yes",
          links: [
            {
              link_title: "مستندات رسمی TypeScript",
              url: "https://www.typescriptlang.org/",
            },
            {
              link_title: "آموزش TypeScript",
              url: "https://www.typescriptlang.org/docs/",
            },
          ],
          Research: [
            {
              title: "بررسی تفاوت TypeScript و JavaScript",
            },
          ],
          Conference: [
            {
              title: "کنفرانس مقدماتی TypeScript",
            },
          ],
        },
        {
          step_title: "انواع داده‌ها",
          step_description: "آشنایی با String، Number، Boolean و Array",
          project_description: "ساخت یک سیستم مدیریت اطلاعات",
          rules_description: "استفاده صحیح از Type و Interface",
          is_published: "yes",
          links: [
            {
              link_title: "TypeScript Handbook",
              url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
            },
          ],
          Research: [
            {
              title: "بررسی Interface و Type در TypeScript",
            },
          ],
          Conference: [
            {
              title: "کنفرانس انواع داده‌ها",
            },
          ],
        },
      ],
    },

    body_response: {
      success: true,
      message: "successfully",

      body: {
        id: 17,
        title: "ali",
        description: "آموزش TypeScript از مقدماتی تا پیشرفته",
        image_ulr: "/uploads/a46663ac-22f7-4d3e-aa01-5bc65e87f2ed.webp",
        is_published: "yes",
        created_at: "2026-11-26T16:59:34.943Z",
        updated_at: "2026-11-26T16:59:34.943Z",
        deleted_at: null,
      },
    },
  },
  {
    id: "get-course",
    title: "دریافت دوره با ایدی",
    description: "nothing",
    api_route: "/api/course/:id",
    method: "GET",

    note: "عدد باشه ایدی ها ",

    body_request: {},

    body_response: {
      success: true,

      message: {
        id: 17,
        title: "ali",
        description: "آموزش TypeScript از مقدماتی تا پیشرفته",
        image_ulr: "/uploads/a46663ac-22f7-4d3e-aa01-5bc65e87f2ed.webp",
        is_published: "yes",
        steps: [
          {
            id: 11,
            step_title: "مقدمات TypeScript",
            step_description: "آشنایی با TypeScript و تفاوت آن با JavaScript",
            project_description: "ساخت اولین پروژه TypeScript",
            rules_description: "تمرین و یادگیری مفاهیم پایه",
            is_published: "yes",
            links: [
              {
                id: 17,
                link_title: "مستندات رسمی TypeScript",
                url: "https://www.typescriptlang.org/",
                created_at: "2026-11-26T16:59:34.969Z",
                updated_at: "2026-11-26T16:59:34.969Z",
                deleted_at: null,
              },
              {
                id: 18,
                link_title: "آموزش TypeScript",
                url: "https://www.typescriptlang.org/docs/",
                created_at: "2026-11-26T16:59:34.972Z",
                updated_at: "2026-11-26T16:59:34.972Z",
                deleted_at: null,
              },
            ],
            image: [
              {
                id: 11,
                url: "/uploads/425bf866-3da9-4c8a-816a-42927c79ccae.webp",
                created_at: "2026-11-26T16:59:34.984Z",
                updated_at: "2026-11-26T16:59:34.984Z",
                deleted_at: null,
              },
            ],
            Research: [
              {
                id: 11,
                title: "بررسی تفاوت TypeScript و JavaScript",
                created_at: "2026-11-26T16:59:34.977Z",
                updated_at: "2026-11-26T16:59:34.977Z",
                deleted_at: null,
              },
            ],
            Conference: [
              {
                id: 11,
                title: "کنفرانس مقدماتی TypeScript",
                created_at: "2026-11-26T16:59:34.980Z",
                updated_at: "2026-11-26T16:59:34.980Z",
                deleted_at: null,
              },
            ],
            created_at: "2026-11-26T16:59:34.962Z",
            updated_at: "2026-11-26T16:59:34.962Z",
            deleted_at: null,
          },
          {
            id: 12,
            step_title: "انواع داده‌ها",
            step_description: "آشنایی با String، Number، Boolean و Array",
            project_description: "ساخت یک سیستم مدیریت اطلاعات",
            rules_description: "استفاده صحیح از Type و Interface",
            is_published: "yes",
            links: [
              {
                id: 19,
                link_title: "TypeScript Handbook",
                url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
                created_at: "2026-11-26T16:59:34.990Z",
                updated_at: "2026-11-26T16:59:34.990Z",
                deleted_at: null,
              },
            ],
            image: [
              {
                id: 12,
                url: "/uploads/6dff3ccd-353d-4422-aa40-98667891cbec.webp",
                created_at: "2026-11-26T16:59:34.996Z",
                updated_at: "2026-11-26T16:59:34.996Z",
                deleted_at: null,
              },
            ],
            Research: [
              {
                id: 12,
                title: "بررسی Interface و Type در TypeScript",
                created_at: "2026-11-26T16:59:34.993Z",
                updated_at: "2026-11-26T16:59:34.993Z",
                deleted_at: null,
              },
            ],
            Conference: [
              {
                id: 12,
                title: "کنفرانس انواع داده‌ها",
                created_at: "2026-11-26T16:59:34.995Z",
                updated_at: "2026-11-26T16:59:34.995Z",
                deleted_at: null,
              },
            ],
            created_at: "2026-11-26T16:59:34.987Z",
            updated_at: "2026-11-26T16:59:34.987Z",
            deleted_at: null,
          },
        ],
        created_at: "2026-11-26T16:59:34.943Z",
        updated_at: "2026-11-26T16:59:34.943Z",
        deleted_at: null,
      },
    },
  },
  {
    id: "get-all-course",
    title: "دریافت تمام دوره ها ",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/getAll_course",
    method: "GET",

    note: "عدد باشه ایدی ها ",

    body_request: {},

    body_response: {
      success: true,

      message: [
        {
          id: 1,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/21c34f64-c9b6-403b-8083-82cd9970e58f.webp",
          is_published: "no",
          created_at: "2026-11-24T13:54:56.859Z",
          updated_at: "2026-11-24T13:54:56.859Z",
          deleted_at: null,
        },
        {
          id: 2,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/4b1cb37f-6e21-477d-8f96-8db77ab472d7.webp",
          is_published: "no",
          created_at: "2026-11-24T14:33:53.291Z",
          updated_at: "2026-11-24T14:33:53.291Z",
          deleted_at: null,
        },
        {
          id: 3,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/5015faa2-ed43-4443-98fd-73fe7cc1574b.webp",
          is_published: "no",
          created_at: "2026-11-24T14:39:26.684Z",
          updated_at: "2026-11-24T14:39:26.684Z",
          deleted_at: null,
        },
        {
          id: 5,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/998797cd-0035-4f23-8cd9-74350c2e1b39.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:43.240Z",
          updated_at: "2026-11-24T16:44:43.240Z",
          deleted_at: null,
        },
        {
          id: 6,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/931e4ddd-66f3-4335-9221-7374dc877625.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:45.905Z",
          updated_at: "2026-11-24T16:44:45.905Z",
          deleted_at: null,
        },
        {
          id: 7,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/eeda302a-3f96-4f40-8fe8-33f96242c806.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:46.536Z",
          updated_at: "2026-11-24T16:44:46.536Z",
          deleted_at: null,
        },
        {
          id: 8,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/26755fea-a78d-493f-8887-527d542eeb97.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:46.886Z",
          updated_at: "2026-11-24T16:44:46.886Z",
          deleted_at: null,
        },
        {
          id: 9,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/27eabc5e-8333-4cbb-89ba-a8334acfc4af.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:47.236Z",
          updated_at: "2026-11-24T16:44:47.236Z",
          deleted_at: null,
        },
        {
          id: 10,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/0f48f07e-b4a0-4694-9b02-808f9ec2678d.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:47.758Z",
          updated_at: "2026-11-24T16:44:47.758Z",
          deleted_at: null,
        },
        {
          id: 11,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/5bef6631-1761-4ddb-92bc-d7d6ae218d8f.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:48.588Z",
          updated_at: "2026-11-24T16:44:48.588Z",
          deleted_at: null,
        },
        {
          id: 13,
          title: "ali",
          description: "آموزش TypeScript از مقدماتی تا پیشرفته",
          image_ulr: "/uploads/ec1dde98-7483-405d-8bd1-bdcc6093429f.webp",
          is_published: "yes",
          created_at: "2026-11-26T03:05:24.716Z",
          updated_at: "2026-11-26T03:05:24.716Z",
          deleted_at: null,
        },
        {
          id: 14,
          title: "ali",
          description: "آموزش TypeScript از مقدماتی تا پیشرفته",
          image_ulr: "/uploads/6971989c-4c51-4a75-a80e-84aaa333285f.webp",
          is_published: "yes",
          created_at: "2026-11-26T03:05:30.073Z",
          updated_at: "2026-11-26T03:05:30.073Z",
          deleted_at: null,
        },
        {
          id: 15,
          title: "ali",
          description: "آموزش TypeScript از مقدماتی تا پیشرفته",
          image_ulr: "/uploads/799c7eae-12e8-4668-8e12-1d251c86c8ad.webp",
          is_published: "yes",
          created_at: "2026-11-26T16:57:36.166Z",
          updated_at: "2026-11-26T16:57:36.166Z",
          deleted_at: null,
        },
        {
          id: 16,
          title: "ali",
          description: "آموزش TypeScript از مقدماتی تا پیشرفته",
          image_ulr: "/uploads/a1937851-cdd7-4c0c-a15a-d90926f309d0.webp",
          is_published: "yes",
          created_at: "2026-11-26T16:59:24.596Z",
          updated_at: "2026-11-26T16:59:24.596Z",
          deleted_at: null,
        },
        {
          id: 17,
          title: "ali",
          description: "آموزش TypeScript از مقدماتی تا پیشرفته",
          image_ulr: "/uploads/a46663ac-22f7-4d3e-aa01-5bc65e87f2ed.webp",
          is_published: "yes",
          created_at: "2026-11-26T16:59:34.943Z",
          updated_at: "2026-11-26T16:59:34.943Z",
          deleted_at: null,
        },
      ],
    },
  },
  {
    id: "delet-course",
    title: "حذف دوره ",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/delete_course/:id",
    method: "DELETE",

    note: "یادت باشه با حذف تمام step هاشم حذف میشه",

    body_request: {},

    body_response: {
      success: true,
      message: "course deleted successfully",
    },
  },
  {
    id: "delet-course-step",
    title: "حذف step ",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/:courseId/steps/:stepId",
    method: "DELETE",

    note: "nothing",

    body_request: {},

    body_response: {
      success: true,
      message: "course deleted successfully",
    },
  },
  {
    id: "delet-course-step-link",
    title: "حذف step  link",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/steps/:stepId/links/:linkId",
    method: "DELETE",

    note: "nothing",

    body_request: {},

    body_response: {
      success: true,
      message: "course deleted successfully",
    },
  },
  {
    id: "delet-course-step-research",
    title: "حذف step  تحقیق",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/steps/:stepId/research/:researchId",
    method: "DELETE",

    note: "nothing",

    body_request: {},

    body_response: {
      success: true,
      message: "course deleted successfully",
    },
  },
  {
    id: "delet-course-step-confrence",
    title: "حذف step  کنفرانس",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/steps/:stepId/conferences/:conferenceId",
    method: "DELETE",

    note: "nothing",

    body_request: {},

    body_response: {
      success: true,
      message: "course deleted successfully",
    },
  },
  {
    id: "delet-course-step-image",
    title: "حذف step  عکس",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/steps/:stepId/images/:imageId",
    method: "DELETE",

    note: "nothing",

    body_request: {},

    body_response: {
      success: true,
      message: "course deleted successfully",
    },
  },
  {
    id: "update-course",
    title: "اپدیت کردن دوره ",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/update_course/:id",
    method: "PATCH",

    note: "و اینکه برای اپدیت کردن عکس دوره به این فیلد image_ulr فایل رو بده و درخواست تتو بزن ",

    body_request: {
      title: "string",
      description: "string",
      is_published: "yes or no",
    },

    body_response: {
      success: true,
      message: "course update successfully",
    },
  },
  {
    id: "update-step",
    title: "اپدیت کردن step ",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/update_course/:id",
    method: "PATCH",

    note: "و اینکه فرقی نمیکنه کدوم فیلد رو میخوای اپدیت کنی اما ایدی الزامیه ",

    body_request: {
      steps: [
        {
          id: "step id",
          step_title: "string",
          step_description: "string",
          project_description: "string",
          rules_description: "string",
          is_published: "yes or no",
        },
      ],
    },

    body_response: {
      success: true,
      message: "course update successfully",
    },
  },
  {
    id: "update-step-link-research-contre nce",
    title: "اپدیت کردن لینک وتحفیق کنفرانس ",
    description: "عشق مایی اقا ممد",
    api_route: "/api/course/update_course/:id",
    method: "PATCH",

    note: "و اینکه فرقی نمیکنه کدوم فیلد رو میخوای اپدیت کنی اما ایدی الزامیه و ایدی به step اشاره داره",

    body_request: {
      steps: [
        {
          id: 1,
          links: [
            {
              id: 1,
              link_title: "لینک ویرایش‌شده",
              url: "https://example.com",
            },
            {
              link_title: "لینک جدید",
              url: "https://google.com",
            },
          ],
          Research: [
            {
              id: 1,
              title: "تحقیق ویرایش‌شده",
            },
          ],
          Conference: [
            {
              id: 1,
              title: "کنفرانس ویرایش‌شده",
            },
          ],
        },
      ],
    },

    body_response: {
      success: true,
      message: "course update successfully",
    },
  },
  {
    id: "update-step-image",
    title: "اپدیت کردن step عکس",
    description: "عشق مایی اقا ممد",
    api_route: "/api/course/update_course/:id",
    method: "PATCH",

    note: "و اینکه فرقی نمیکنه کدوم فیلد رو میخوای اپدیت کنی اما ایدی الزامیه و ایدی به step اشاره داره. و همونطوری که قبلا بهت گفتم عکس های هر step داخل فیلد step_*_images گذاشته میشن و همچنین گفتم که اگر step شماره یک باشه باید فیلد عکس برابر با step_0_images باشه. و اگه خواستی عکس یک step رو عوض کنی باید فیلد رو step_*_images اینطوری بزاری",

    body_request: {
      steps: [
        {
          id: 1,
        },
      ],
    },

    body_response: {
      success: true,
      message: "course update successfully",
    },
  },
];
