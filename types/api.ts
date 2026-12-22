export interface BaseResponse<T> {
    data: T
    status: Status
}

export interface Status {
    code:    number;
    message: string;
}

export interface Pagination {
    last:                   boolean;
    first:                  boolean;
    size:                   number;
    empty:                  boolean;
    total_pages:            number;
    current_page:           number;
    current_total_elements: number;
    total_elements:         number;
}

export interface CommonCodeResponse{
    codes: CommonCode[]
}

export interface CommonCode{
    code:       string;
    code_en_nm: string;
    order_by:   string;
    default_yn: string;
}
