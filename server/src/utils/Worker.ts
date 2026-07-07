export interface Worker {
  personId: number;
  role:  worker_role;
  nickName: string;     
  password: string;       
}

enum worker_role {
  WORKER,
  ADMIN
}