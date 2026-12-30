using System.Net;
using System.Net.Http.Json;
using CrudOperation.Api.Tests.Infrastructure;

namespace CrudOperation.Api.Tests.Controllers;

public class PeopleControllerTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    private readonly HttpClient _client = factory.CreateClient();

    // The JSON shape a client expects. Kept separate from the API's PersonResponse on purpose:
    // if someone renames a field in PersonResponse, these tests fail and warn you.
    private record PersonResult(int Id, string FirstName, string LastName);

    private async Task<PersonResult> CreatePersonAsync(string firstName, string lastName)
    {
        var response = await _client.PostAsJsonAsync("/api/people", new { firstName, lastName });
        response.EnsureSuccessStatusCode();

        return (await response.Content.ReadFromJsonAsync<PersonResult>())!;
    }

    [Fact]
    public async Task Create_ReturnsCreated_AndPersonCanBeFetched()
    {
        var response = await _client.PostAsJsonAsync("/api/people", new { firstName = "Jane", lastName = "Doe" });

        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        var created = await response.Content.ReadFromJsonAsync<PersonResult>();
        var fetched = await _client.GetFromJsonAsync<PersonResult>(response.Headers.Location);
        Assert.Equal(created, fetched);
    }

    [Fact]
    public async Task Create_IgnoresIdSentByClient()
    {
        var response = await _client.PostAsJsonAsync("/api/people", new { id = 500, firstName = "Jane", lastName = "Doe" });

        var created = await response.Content.ReadFromJsonAsync<PersonResult>();
        Assert.NotEqual(500, created!.Id);
    }

    [Fact]
    public async Task Create_WithoutLastName_ReturnsBadRequest()
    {
        var response = await _client.PostAsJsonAsync("/api/people", new { firstName = "Jane" });

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Create_WithNameOver30Characters_ReturnsBadRequest()
    {
        var response = await _client.PostAsJsonAsync("/api/people", new { firstName = new string('a', 31), lastName = "Doe" });

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task GetAll_IncludesCreatedPerson()
    {
        var person = await CreatePersonAsync("John", "Smith");

        var people = await _client.GetFromJsonAsync<List<PersonResult>>("/api/people");

        Assert.Contains(person, people!);
    }

    [Fact]
    public async Task GetById_WhenMissing_ReturnsNotFound()
    {
        var response = await _client.GetAsync("/api/people/99999");

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact]
    public async Task Update_ChangesName()
    {
        var person = await CreatePersonAsync("Jane", "Doe");

        var response = await _client.PutAsJsonAsync($"/api/people/{person.Id}", new { firstName = "Janet", lastName = "Doe" });

        Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);
        var updated = await _client.GetFromJsonAsync<PersonResult>($"/api/people/{person.Id}");
        Assert.Equal("Janet", updated!.FirstName);
    }

    [Fact]
    public async Task Update_WhenMissing_ReturnsNotFound()
    {
        var response = await _client.PutAsJsonAsync("/api/people/99999", new { firstName = "Jane", lastName = "Doe" });

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact]
    public async Task Delete_RemovesPerson()
    {
        var person = await CreatePersonAsync("Jane", "Doe");

        var response = await _client.DeleteAsync($"/api/people/{person.Id}");

        Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);
        var getResponse = await _client.GetAsync($"/api/people/{person.Id}");
        Assert.Equal(HttpStatusCode.NotFound, getResponse.StatusCode);
    }

    [Fact]
    public async Task Delete_WhenMissing_ReturnsNotFound()
    {
        var response = await _client.DeleteAsync("/api/people/99999");

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}
