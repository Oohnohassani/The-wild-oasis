import styled from "styled-components";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";

const FormRow = styled.div`
  display: grid;
  align-items: center;
  grid-template-columns: 24rem 1fr 1.2fr;
  gap: 2.4rem;

  padding: 1.2rem 0;

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    padding-bottom: 0;
  }

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }

  &:has(button) {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
  }
`;

const Label = styled.label`
  font-weight: 500;
`;

const Error = styled.span`
  font-size: 1.4rem;
  color: var(--color-red-700);
`;

function CreateCabinForm() {
  // React hook form
  const { register, handleSubmit, reset, getValues, formState } = useForm();

  const { errors } = formState;
  // console.log(errors);

  // React query
  const queryClient = useQueryClient();

  const { mutate, isLoading } = useMutation({
    mutationFn: function (newCabin) {
      // Destructure the object
      const cabin = newCabin.cabin;
      const file = newCabin.file;

      // Send it to supabase
      return createCabin(cabin, file);
    },

    onSuccess: function () {
      toast.success("A new cabin was created 🥳");

      // Invalidation
      queryClient.invalidateQueries({
        queryKey: ["cabins"],
      });

      // Reset form fields after success notification
      reset();
    },

    onError: function (error) {
      toast.error(error.message);
    },
  });

  // Handlers 🖱️
  function handleOnSubmit(data) {
    //Note: data is already an object i.e; {...}
    mutate({ cabin: data, file: data?.image[0] });
  }

  function handleOnError(errors) {
    // console.error(errors);
  }

  return (
    <Form onSubmit={handleSubmit(handleOnSubmit, handleOnError)}>
      <FormRow>
        <Label htmlFor="name">Cabin name</Label>
        <Input
          type="text"
          disabled={isLoading}
          id="name"
          {...register("name", { required: "This field is required" })}
        />

        {errors?.name?.message && <Error>{errors?.name?.message}</Error>}
      </FormRow>

      <FormRow>
        <Label htmlFor="maxCapacity">Maximum capacity</Label>
        <Input
          type="number"
          disabled={isLoading}
          id="maxCapacity"
          {...register("maxCapacity", {
            required: "This field is required",
            min: {
              value: 1,
              message: "The minimum capacity is 1",
            },
          })}
        />

        {errors?.maxCapacity?.message && (
          <Error>{errors?.maxCapacity?.message}</Error>
        )}
      </FormRow>

      <FormRow>
        <Label htmlFor="regularPrice">Regular price</Label>
        <Input
          type="number"
          disabled={isLoading}
          id="regularPrice"
          {...register("regularPrice", {
            required: "This field is required",
            min: {
              value: 100,
              message: "Minimum price is 100",
            },
          })}
        />

        {errors?.regularPrice?.message && (
          <Error>{errors?.regularPrice?.message}</Error>
        )}
      </FormRow>

      <FormRow>
        <Label htmlFor="discount">Discount</Label>
        <Input
          type="number"
          id="discount"
          disabled={isLoading}
          defaultValue={0}
          {...register("discount", {
            required: "This field is required",

            // Validate
            validate: function (value) {
              if (Number(value) >= Number(getValues("regularPrice"))) {
                return "Discount can not be greater than the regular price";
              }
            },
          })}
        />

        {errors?.discount?.message && (
          <Error>{errors?.discount?.message}</Error>
        )}
      </FormRow>

      <FormRow>
        <Label htmlFor="description">Description for website</Label>
        <Textarea
          type="number"
          id="description"
          defaultValue=""
          {...register("description", { required: "This field is required" })}
        />

        {errors?.description?.message && (
          <Error>{errors?.description?.message}</Error>
        )}
      </FormRow>

      <FormRow>
        <Label htmlFor="image">Cabin photo</Label>
        <FileInput
          id="image"
          type="file"
          disabled={isLoading}
          accept="image/*"
          {...register("image", { required: "This field is required" })}
        />

        {errors?.image?.message && <Error>{errors?.image?.message}</Error>}
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button variation="secondary" type="reset">
          Cancel
        </Button>
        <Button disabled={isLoading}>Add cabin</Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
