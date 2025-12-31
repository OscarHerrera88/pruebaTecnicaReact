import api from "./axios";

export interface Action {
  id: string;
  name: string;
  description?: string;
  status: number; // 1 = Active, 0 = Inactive
  icon?: string;
  color?: string;
  createdAt?: string;
}

export interface ActionsResponse {
  data: {
    data: Action[];
    pageSize: number;
    pageNumber: number;
    totalElements: number;
    totalPages: number;
  };
}

// GET
export const getActions = async (
  pageNumber = 1,
  pageSize = 10
): Promise<ActionsResponse> => {
  const response = await api.get(
    `/api/v1/actions/admin-list?pageNumber=${pageNumber}&pageSize=${pageSize}`
  );
  return response.data;
};

// POST
export interface CreateActionPayload {
  name: string;
  description: string;
  status: number; // 1 = Active, 0 = Inactive
}

export const createAction = async (payload: CreateActionPayload) => {
  const response = await api.post("/api/v1/actions/admin-add", payload);
  return response.data;
};

// PUT
export const updateAction = async (
  id: string,
  payload: CreateActionPayload
) => {
  const response = await api.put(
    `/api/v1/actions/admin-update/${id}`,
    payload
  );
  return response.data;
};

// DELETE
export const deleteAction = async (id: string) => {
  const response = await api.delete(
    `/api/v1/actions/admin-delete/${id}`
  );
  return response.data;
};
